#!/bin/bash
cp /opt/demo-api/scripts/demo-api.service /etc/systemd/system/demo-api.service
systemctl daemon-reload
systemctl enable demo-api
systemctl restart demo-api