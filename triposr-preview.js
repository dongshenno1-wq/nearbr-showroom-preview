const dialog = document.querySelector('#photo-preview');
const status = dialog.querySelector('[role=status]');
const studioLink = dialog.querySelector('a');
const image = dialog.querySelector('img');
let photoUrl;

document.querySelector('#open-photo-preview').addEventListener('click', async () => {
  dialog.showModal();
  studioLink.hidden = true;
  status.textContent = '正在检查生成服务…';
  try {
    const response = await fetch('https://studio.nearbr.com/api/config', {
      cache: 'no-store', signal: AbortSignal.timeout(5000)
    });
    if (!response.ok) throw new Error();
    const { photoGen } = await response.json();
    if (photoGen?.provider === 'triposr' && photoGen.configured) {
      status.textContent = 'TripoSR 已就绪。前往建模网站上传照片并生成 GLB。';
      studioLink.hidden = false;
    } else {
      status.textContent = '可以在这里预览照片。服务器启用 TripoSR 后，就可以生成 GLB。';
    }
  } catch {
    status.textContent = '暂时无法读取服务器状态。照片仍可在当前页面预览。';
  }
});

const input = dialog.querySelector('input');
input.addEventListener('change', () => {
  if (photoUrl) URL.revokeObjectURL(photoUrl);
  const photo = input.files[0];
  photoUrl = photo ? URL.createObjectURL(photo) : undefined;
  if (photoUrl) image.src = photoUrl;
  else image.removeAttribute('src');
  image.hidden = !photoUrl;
});
dialog.addEventListener('close', () => {
  if (photoUrl) URL.revokeObjectURL(photoUrl);
  photoUrl = undefined;
  input.value = '';
  image.removeAttribute('src');
  image.hidden = true;
});
