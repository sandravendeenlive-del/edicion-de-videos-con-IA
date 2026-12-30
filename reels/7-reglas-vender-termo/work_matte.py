import cv2, numpy as np, sys, mediapipe as mp
from mediapipe.tasks.python import vision, BaseOptions
src, out, t0, t1 = sys.argv[1], sys.argv[2], float(sys.argv[3]), float(sys.argv[4])
seg = vision.ImageSegmenter.create_from_options(vision.ImageSegmenterOptions(base_options=BaseOptions(model_asset_path='/home/user/models/mc.tflite'),
      running_mode=vision.RunningMode.VIDEO, output_confidence_masks=True))
cap = cv2.VideoCapture(src); fps = cap.get(5); cap.set(cv2.CAP_PROP_POS_MSEC, t0 * 1000)
i = int(round(t0 * fps)); w = cv2.VideoWriter(out, cv2.VideoWriter_fourcc(*'MJPG'), fps, (1080, 1920), False)
while i < t1 * fps:
    ok, f = cap.read()
    if not ok: break
    r = seg.segment_for_video(mp.Image(image_format=mp.ImageFormat.SRGB, data=cv2.cvtColor(f, cv2.COLOR_BGR2RGB)), int(i * 1000 / fps))
    bg = r.confidence_masks[0].numpy_view()  # 0 = fondo
    m = np.clip((1 - bg - 0.15) / 0.7, 0, 1)
    m = cv2.resize(m.astype(np.float32), (1080, 1920), interpolation=cv2.INTER_CUBIC)
    m = np.clip((cv2.GaussianBlur(m, (0, 0), 2) - 0.5) * 2.2 + 0.5, 0, 1)
    w.write((m * 255).astype(np.uint8)); i += 1
w.release(); print('frames', i)
