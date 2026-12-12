#!/usr/bin/env bash
set -euo pipefail

DIR="$(cd "$(dirname "$0")" && pwd)"
BASE="${FLYLIGHT_ANDROID_BASE:-$HOME/.local/share/flylight-android}"
JAVA_HOME="${JAVA_HOME:-$BASE/jdk17}"
ANDROID_HOME="${ANDROID_HOME:-$BASE/sdk}"
BT="$ANDROID_HOME/build-tools/34.0.0"
PLATFORM="$ANDROID_HOME/platforms/android-34/android.jar"

export PATH="$JAVA_HOME/bin:$BT:$PATH"

if [ -f "$DIR/.env.keystore" ]; then
  set -a
  # shellcheck disable=SC1091
  source "$DIR/.env.keystore"
  set +a
fi

if [ -z "${FLYLIGHT_KEYSTORE_PASS:-}" ]; then
  echo "Error: set FLYLIGHT_KEYSTORE_PASS env var (or define it in android-app/.env.keystore)." >&2
  exit 1
fi
export FLYLIGHT_KEYSTORE_PASS

BUILD="$DIR/build"
rm -rf "$BUILD"
mkdir -p "$BUILD/res" "$BUILD/gen" "$BUILD/classes" "$BUILD/dex"

# 1. Compile resources & link base APK
aapt2 compile --dir "$DIR/res" -o "$BUILD/res/compiled.zip"
aapt2 link \
  -o "$BUILD/unsigned.apk" \
  -I "$PLATFORM" \
  --manifest "$DIR/AndroidManifest.xml" \
  --java "$BUILD/gen" \
  "$BUILD/res/compiled.zip"

# 2. Compile Java sources
javac --release 17 -cp "$PLATFORM" -d "$BUILD/classes" \
  "$DIR/src/com/flylight/room/MainActivity.java" \
  "$BUILD/gen/com/flylight/room/R.java"

# 3. Convert bytecode to DEX
d8 --lib "$PLATFORM" --output "$BUILD/dex" $(find "$BUILD/classes" -name '*.class')

# 4. Inject classes.dex into APK and zipalign
cp "$BUILD/dex/classes.dex" "$BUILD/classes.dex"
(cd "$BUILD" && python3 -c "
import zipfile
with zipfile.ZipFile('unsigned.apk', 'a', compression=zipfile.ZIP_DEFLATED) as z:
    z.write('classes.dex', 'classes.dex')
")
zipalign -f -p 4 "$BUILD/unsigned.apk" "$BUILD/aligned.apk"

# 5. Generate keystore if missing and sign APK (passwords read from env, never argv)
KEYSTORE="$DIR/flylight.keystore"
if [ ! -f "$KEYSTORE" ]; then
  keytool -genkeypair -v \
    -keystore "$KEYSTORE" \
    -alias flylight \
    -keyalg RSA -keysize 2048 \
    -validity 10000 \
    -storepass:env FLYLIGHT_KEYSTORE_PASS \
    -keypass:env FLYLIGHT_KEYSTORE_PASS \
    -dname "CN=FlyLight, OU=Home, O=FlyLight, L=Home, S=Home, C=RU"
fi

apksigner sign \
  --ks "$KEYSTORE" \
  --ks-key-alias flylight \
  --ks-pass env:FLYLIGHT_KEYSTORE_PASS \
  --key-pass env:FLYLIGHT_KEYSTORE_PASS \
  --out "$DIR/FlyLight.apk" \
  "$BUILD/aligned.apk"

apksigner verify --verbose "$DIR/FlyLight.apk"
ls -lh "$DIR/FlyLight.apk"
