#!/bin/bash
set -eu
cd "$(dirname "$0")"
python3 bundle.py
node test.js
export PATH="$ANDROID_HOME/build-tools/35.0.0:$PATH"
jar="$ANDROID_HOME/platforms/android-35/android.jar"
out=$(mktemp -d)
mkdir "$out/classes"
java com.sun.tools.javac.Main -source 8 -target 8 -bootclasspath "$jar" -d "$out/classes" MainActivity.java
d8 --lib "$jar" --min-api 26 --output "$out" "$out"/classes/play/kajucode/island/*.class
aapt2 compile --dir res -o "$out/res.zip"
aapt2 link -o "$out/base.apk" --manifest AndroidManifest.xml -I "$jar" -A assets "$out/res.zip"
(cd "$out" && zip -q base.apk classes.dex)
zipalign -f 4 "$out/base.apk" "$out/aligned.apk"
if [ -z "${KEYSTORE:-}" ]; then
 export STOREPASS=$(openssl rand -hex 24)
 KEYSTORE="$out/test.jks"
 keytool -genkeypair -keystore "$KEYSTORE" -storepass:env STOREPASS -alias kaju -keyalg RSA -keysize 2048 -validity 3650 -dname "CN=Kaju Code Test"
fi
apksigner sign --ks "$KEYSTORE" --ks-pass env:STOREPASS --v4-signing-enabled false --out "${APK_PATH:-../KajuCode.apk}" "$out/aligned.apk"
apksigner verify --verbose "${APK_PATH:-../KajuCode.apk}"
aapt dump badging "${APK_PATH:-../KajuCode.apk}" | head -10
