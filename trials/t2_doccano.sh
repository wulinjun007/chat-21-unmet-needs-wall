#!/usr/bin/env bash
# t2：doccano 本机安装、初始化、起 Web 服务，确认首页与健康检查可访问。运行：bash trials/t2_doccano.sh
# 管理员密码在本机随机生成，只用于这次试跑，不保存、不输出。
set -e; cd "$(dirname "$0")"; V=./.venv-doccano/bin; export DOCCANO_HOME=$PWD/doccano-home; mkdir -p $DOCCANO_HOME
$V/doccano init > out/doccano_init.log 2>&1
PW=$(head -c 18 /dev/urandom | base64 | tr -dc A-Za-z0-9 | head -c 16)
$V/doccano createuser --username trial_admin --password "$PW" > out/doccano_user.log 2>&1 || true
unset PW
($V/doccano webserver --port 8932 > out/doccano_web.log 2>&1 &) ; for i in $(seq 1 40); do sleep 1; curl -s -o /dev/null http://127.0.0.1:8932/ && break; done
HOME_CODE=$(curl -s -o /dev/null -w "%{http_code}" http://127.0.0.1:8932/)
API_CODE=$(curl -s -o /dev/null -w "%{http_code}" http://127.0.0.1:8932/v1/projects)
pkill -f "doccano webserver --port 8932" || true; pkill -f "gunicorn.*8932" || true
VER=$($V/pip show doccano | grep ^Version | cut -d' ' -f2)
echo "{\"doccano\":\"$VER\",\"home\":$HOME_CODE,\"api_projects_unauth\":$API_CODE}" | tee t2_result.json
