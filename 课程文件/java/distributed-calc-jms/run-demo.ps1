# 一键编译并运行演示：内嵌 Broker + 两个服务端 + 客户端
$ErrorActionPreference = "Stop"
Set-Location $PSScriptRoot

mvn -q -B package -DskipTests
java -jar target/jms-calc.jar demo @args
