import os, json, zipfile

BASE = "/storage/emulated/0/Rea Github Upload Path/REA-V7"
OUT = "/storage/emulated/0/Rea Github Upload Path/REA-V7/.zips"
os.makedirs(OUT, exist_ok=True)

PACKAGE_FILES = {
    "rea-v7-core": [
        "README.md",
        "CREDITS.txt",
        "setup-v7.sh",
        "scripts",
        "tools/jdk/java-21-openjdk",
        "tools/libc++",
        "rea-android-ultimate/.harness/lib/libandroid-shmem.so",
        "rea-android-ultimate/.harness/lib/libandroid-spawn.so",
        "rea-android-ultimate/.harness/lib/librz_*.so",
        "rea-android-ultimate/.harness/lib/libfmt.so",
        "rea-android-ultimate/.harness/lib/libprotobuf.so",
        "rea-android-ultimate/.harness/lib/libabsl_*.so",
        "rea-android-ultimate/rea-repo/src",
        "rea-android-ultimate/rea-repo/scripts",
        "rea-android-ultimate/rea-repo/.agents",
        "rea-android-ultimate/rea-repo/skills",
        "rea-android-ultimate/rea-repo/extras",
        "rea-android-ultimate/rea-repo/package.json",
        "rea-android-ultimate/rea-repo/package-lock.json",
        "rea-android-ultimate/rea-repo/tsconfig.build.json",
        "rea-android-ultimate/rea-repo/dist",
        "rea-android-ultimate/rish",
        "rea-android-ultimate/rish_shizuku.dex",
        "rea-android-ultimate/workbench",
    ],
    "rea-v7-android-tools": [
        "rea-android-ultimate/.harness/bin/aapt2",
        "rea-android-ultimate/.harness/apktool.jar",
        "rea-android-ultimate/.harness/jadx",
        "rea-android-ultimate/.harness/bin/rizin",
        "rea-android-ultimate/.harness/lib/librz_*.so",
        "rea-android-ultimate/.harness/lib/libfmt.so",
        "rea-android-ultimate/.harness/lib/libprotobuf.so",
        "rea-android-ultimate/.harness/lib/libabsl_*.so",
        "scripts/native-analysis.sh",
        "scripts/ghidra-decompile.sh",
    ],
    "rea-v7-ghidra": [
        "ghidra/ghidra-arm64.tar.gz",
        "ghidra/scripts",
        "tools/jdk/java-17-openjdk",
        "tools/libc++",
        "rea-android-ultimate/.harness/lib/libandroid-shmem.so",
        "rea-android-ultimate/.harness/lib/libandroid-spawn.so",
        "scripts/ghidra-decompile.sh",
    ],
    "rea-v7-fission": [
        "fission-aarch64-linux-android.tar.gz",
        "rea-android-ultimate/rea-repo/scripts/fission.sh",
    ],
    "rea-v7-kuna": [
        "kuna-linux-arm64.tar.gz",
        "scripts/kuna-decompile.sh",
    ],
    "rea-v7-zword": [
        "zword-aarch64-unknown-linux-gnu.tar.gz",
        "scripts/zword-decompile.sh",
    ],
}

import glob as _glob
def add_path_to_zip(z, base_path, rel_path):
    full_path = os.path.join(base_path, rel_path)
    if '*' in rel_path:
        matches = _glob.glob(full_path)
        if not matches:
            print(f"  WARNING: {rel_path} not found")
            return
        for m in matches:
            arc = os.path.relpath(m, base_path)
            if os.path.isfile(m):
                z.write(m, arc)
            elif os.path.isdir(m):
                for root, dirs, files in os.walk(m):
                    for f in files:
                        full = os.path.join(root, f)
                        a = os.path.relpath(full, base_path)
                        z.write(full, a)
    elif os.path.isfile(full_path):
        z.write(full_path, rel_path)
    elif os.path.isdir(full_path):
        for root, dirs, files in os.walk(full_path):
            for f in files:
                full = os.path.join(root, f)
                arc = os.path.relpath(full, base_path)
                z.write(full, arc)
    else:
        print(f"  WARNING: {rel_path} not found")

for pkg, paths in PACKAGE_FILES.items():
    zip_path = os.path.join(OUT, f"{pkg}.zip")
    print(f"Creating {pkg}.zip...")
    with zipfile.ZipFile(zip_path, 'w', zipfile.ZIP_DEFLATED) as z:
        for p in paths:
            add_path_to_zip(z, BASE, p)
    size = os.path.getsize(zip_path)
    print(f"  Done: {size / (1024*1024):.1f} MB")

print("\nAll zips created in", OUT)
for f in sorted(os.listdir(OUT)):
    print(f"  {f}: {os.path.getsize(os.path.join(OUT, f)) / (1024*1024):.1f} MB")
