#!/bin/sh
# Compile once, then run the demo:  ./run.sh S002 [--trace] [--chat] [--class] [--search "words"] [--live]
cd "$(dirname "$0")"
./mvnw -q -B compile dependency:build-classpath -Dmdep.outputFile=target/classpath.txt >/dev/null || exit 1
exec java -cp "target/classes:$(cat target/classpath.txt)" edu.example.gradebook.ai.Main "$@"
