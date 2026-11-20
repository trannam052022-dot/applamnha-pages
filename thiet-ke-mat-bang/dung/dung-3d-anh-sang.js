/* ALN · Dựng mặt bằng — xem 3D: ánh sáng trong nhà + hậu kỳ hình (20/11/2026)
 *
 * Vì sao: ánh sáng trời (HemisphereLight + môi trường) chiếu đều mọi bề mặt, không bị tường/trần che, nên đứng
 * trong phòng thấy tường trắng phẳng, đồ đạc không có bóng chân, ban ngày cửa sổ không "hắt sáng" vào phòng.
 *
 * 1) Cửa sổ hắt sáng: mỗi ô kính trên tường ngoài là một nguồn sáng mặt phẳng (RectAreaLight) quay vào trong.
 *    Bể đèn số lượng cố định (máy tính 8, điện thoại 4) → bật/tắt không biên dịch lại shader. Đèn gán cho các ô
 *    kính gần máy quay nhất, ưu tiên ô kính của chính phòng đang đứng; độ sáng theo trời (sáng/chiều/tối, mưa).
 *    Chỉ bật khi đứng trong nhà và máy chưa phải tự hạ xuống 2 mức nhẹ nhất.
 * 2) Trong nhà giảm ánh sáng trời tán xạ còn khoảng 60%, bù phơi sáng nhẹ (chỉ lúc vẽ, không đổi số liệu của dung-3d-song.js) → phòng
 *    có chỗ sáng gần cửa, chỗ tối sâu trong phòng như thật.
 * 3) Hậu kỳ: bóng đổ góc (GTAO) cả khi đi trong nhà, toả sáng nhẹ quanh cửa sổ/đèn (bloom), viền tối nhẹ +
 *    tăng tương phản như ảnh chụp. Máy tính: mọi khung hình. Điện thoại: khi máy quay đứng yên ~0,35 giây thì vẽ
 *    lại 1 khung "nét" có đủ hậu kỳ (đang kéo xoay vẫn vẽ nhanh như cũ, không nóng máy).
 */
import * as THREE from 'three';
import { RectAreaLightUniformsLib } from 'three/addons/lights/RectAreaLightUniformsLib.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { GTAOPass } from 'three/addons/postprocessing/GTAOPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';

/* ---------------- cửa sổ hắt sáng ---------------- */
export function taoAnhSangCua(ctx) {
  const { scene, camera, troi, M, nho } = ctx;
  RectAreaLightUniformsLib.init();
  const SO = nho ? 4 : 8, be = [];
  for (let i = 0; i < SO; i++) { const l = new THREE.RectAreaLight('#f2f6ff', 0, 1, 1); l.position.set(0, -60, 0); l.visible = false; scene.add(l); be.push(l); }
  let dsCua = [], nha = null, viTriGan = new THREE.Vector3(1e9, 0, 0), vungGan = null, canGan = true;
  const v3 = new THREE.Vector3(), q = new THREE.Quaternion(), s3 = new THREE.Vector3(), b3 = new THREE.Box3();

  function trongNha(x, z) { const c = nha.pt.oTrong(x, z); if (c < 0) return null; const v = nha.vung(nha.pt.vung[c]); return v && v.trongNha ? v.ma : null; }
  // Tìm mọi ô kính (M.kinh) nằm trên tường ngoài: một bên trong nhà, một bên ngoài nhà.
  function ganNha(n) {
    nha = n; dsCua = []; canGan = true;
    if (!nha) return;
    nha.goc.updateMatrixWorld(true);
    nha.goc.traverse((o) => {
      if (!o.isMesh || o.material !== M.kinh || !o.geometry || !o.geometry.parameters) return;
      const p = o.geometry.parameters; if (!(p.width > 0.25 && p.height > 0.25)) return;
      o.matrixWorld.decompose(v3, q, s3);
      const w = p.width * Math.abs(s3.x), h = p.height * Math.abs(s3.y);
      const n0 = new THREE.Vector3(0, 0, 1).applyQuaternion(q); n0.y = 0; if (n0.lengthSq() < 0.5) return; n0.normalize();
      b3.setFromObject(o); const tam = b3.getCenter(new THREE.Vector3());
      const a = trongNha(tam.x + n0.x * 0.4, tam.z + n0.z * 0.4), b = trongNha(tam.x - n0.x * 0.4, tam.z - n0.z * 0.4);
      if ((a === null) === (b === null)) return; // kính giữa hai phòng hoặc ngoài sân: bỏ
      const vao = a !== null ? n0 : n0.clone().negate();
      dsCua.push({ tam, vao, w, h, vung: a !== null ? a : b });
    });
  }
  // Gán bể đèn cho các ô kính gần máy quay nhất (đứng trong phòng: ô kính của phòng đó trước).
  function ganDen() {
    canGan = false; viTriGan.copy(camera.position);
    const cx = camera.position.x, cz = camera.position.z;
    vungGan = nha ? trongNha(cx, cz) : null;
    const ds = dsCua.map((c) => ({ c, d: Math.hypot(c.tam.x - cx, c.tam.z - cz) - (vungGan !== null && c.vung === vungGan ? 100 : 0) }))
      .sort((a, b) => a.d - b.d).slice(0, SO);
    be.forEach((l, i) => {
      const x = ds[i];
      if (!x) { l.userData.cua = null; l.position.set(0, -60, 0); return; }
      const c = x.c; l.userData.cua = c;
      l.width = c.w; l.height = c.h;
      l.position.copy(c.tam).addScaledVector(c.vao, 0.04);
      l.lookAt(v3.copy(c.tam).addScaledVector(c.vao, 2));
    });
  }
  const mau = new THREE.Color(), trang = new THREE.Color('#ffffff'), am = new THREE.Color('#ffe2b8');
  // Gọi ngay trước khi vẽ. trong: đang đứng trong nhà (chế độ "Đi trong nhà" hoặc điểm tham quan trong nhà).
  // bat = false (máy yếu đã tự hạ mức, hoặc "Nhẹ máy"): tắt hẳn đèn cửa sổ. Đèn chỉ bật khi đứng trong nhà — xem từ
  // ngoài thì trời đã chiếu thẳng vào phòng qua mái hở, không cần; ẩn đèn đỡ tính cho mọi điểm ảnh. Bật/tắt đổi số đèn
  // nên lần đầu đổi chế độ trình duyệt dịch lại shader (một lần), các lần sau dùng lại bản đã dịch.
  function capNhat(trong, bat) {
    const hien = !!(nha && trong && bat !== false && dsCua.length);
    if (be[0].visible !== hien) be.forEach((l) => { l.visible = hien; });
    if (!hien) return;
    if (canGan || camera.position.distanceToSquared(viTriGan) > 1) ganDen();
    const troiSang = Math.max(0, Math.min(1, (troi.intensity - 0.1) / 0.62)); // 0 đêm → 1 trưa nắng (theo dung-3d-song.js)
    mau.copy(troi.color).lerp(trang, 0.55).lerp(am, 0.12);
    be.forEach((l) => {
      const c = l.userData.cua;
      if (!c || troiSang < 0.02) { l.intensity = 0; return; }
      const cungPhong = vungGan === null || c.vung === vungGan;
      l.color.copy(mau);
      l.intensity = 6 * troiSang * (cungPhong ? 1 : 0.4);
    });
  }
  return { ganNha, capNhat, be };
}

/* ---------------- hậu kỳ ---------------- */
const GRADE = {
  uniforms: { tDiffuse: { value: null }, vien: { value: 0.22 }, tuongPhan: { value: 0.06 }, bao: { value: 1.06 } },
  vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
  fragmentShader: [
    'uniform sampler2D tDiffuse; uniform float vien; uniform float tuongPhan; uniform float bao; varying vec2 vUv;',
    'void main(){',
    '  vec4 c = texture2D(tDiffuse, vUv);',
    '  float l = dot(c.rgb, vec3(0.2126, 0.7152, 0.0722));',
    '  c.rgb = mix(vec3(l), c.rgb, bao);', // bão hoà màu nhẹ
    '  c.rgb = clamp(c.rgb + tuongPhan * (c.rgb - 0.5) * (1.0 - abs(c.rgb - 0.5) * 2.0), 0.0, 1.0);', // đường cong chữ S nhẹ
    '  vec2 d = vUv - 0.5; float v = 1.0 - vien * smoothstep(0.25, 0.75, dot(d, d) * 2.2);',
    '  gl_FragColor = vec4(c.rgb * v, c.a);',
    '}'
  ].join('\n')
};

export function taoHauKy(renderer, scene, camera, nho) {
  const rt = new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, samples: nho ? 0 : 4 });
  const composer = new EffectComposer(renderer, rt);
  composer.addPass(new RenderPass(scene, camera));
  const gtao = new GTAOPass(scene, camera, 4, 4); gtao.output = GTAOPass.OUTPUT.Default; gtao.blendIntensity = 0.9;
  gtao.updateGtaoMaterial({ radius: 0.5, distanceExponent: 1.4, thickness: 1.2, scale: 1.0, samples: nho ? 12 : 16 });
  gtao.updatePdMaterial({ lumaPhi: 10, depthPhi: 2, normalPhi: 3, radius: 6, rings: 2, samples: nho ? 12 : 16 });
  composer.addPass(gtao);
  const bloom = new UnrealBloomPass(new THREE.Vector2(4, 4), 0.22, 0.45, 0.88);
  composer.addPass(bloom);
  composer.addPass(new OutputPass());
  const grade = new ShaderPass(GRADE); composer.addPass(grade);
  // GTAO đọc độ sâu: camera.far 600 m làm sai số sâu lớn khi đứng trong phòng → lúc vẽ hậu kỳ trong nhà kéo far về 60 m.
  function ve(trong) {
    const far = camera.far;
    if (trong && far > 60) { camera.far = 60; camera.updateProjectionMatrix(); }
    gtao.blendIntensity = trong ? 1.0 : 0.85;
    composer.render();
    if (camera.far !== far) { camera.far = far; camera.updateProjectionMatrix(); }
  }
  return {
    composer, gtao, bloom, grade, ve,
    setSize: (w, h) => composer.setSize(w, h),
    setPixelRatio: (k) => composer.setPixelRatio(k),
    dispose: () => { composer.dispose(); rt.dispose(); }
  };
}
