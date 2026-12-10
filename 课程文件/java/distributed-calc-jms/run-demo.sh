#!/usr/bin/env bash
# 一键编译并运行演示：内嵌 Broker + 两个服务端 + 客户端
set -euo pipefail
cd "$(dirname "$0")"

mvn -q -B package -DskipTests
exec java -jar target/jms-calc.jar demo "$@"
