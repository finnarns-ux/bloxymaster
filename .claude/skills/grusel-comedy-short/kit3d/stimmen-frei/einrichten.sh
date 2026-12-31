#!/bin/bash
# einmal einrichten (rund 15 GB, dauert etwas): bash einrichten.sh, danach  . ve/bin/activate; export HF_HOME=$PWD/hf HF_HUB_OFFLINE=1
set -e
python3 -m venv ve; . ve/bin/activate
pip install -q torch torchaudio --index-url https://download.pytorch.org/whl/cpu || pip install -q torch torchaudio
pip install -q qwen-tts librosa soundfile praat-parselmouth
export HF_HOME=$PWD/hf HF_HUB_DISABLE_XET=1
python - <<'P'
from huggingface_hub import snapshot_download
for m in ("Qwen/Qwen3-TTS-12Hz-1.7B-VoiceDesign","Qwen/Qwen3-TTS-12Hz-1.7B-Base","jonatasgrosman/wav2vec2-large-xlsr-53-german"): snapshot_download(m)
P
mkdir -p ent ref
