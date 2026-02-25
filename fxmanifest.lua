--[[
    NOVA Framework - Notification System
]]

fx_version 'cerulean'
game 'gta5'

name 'nova_notify'
description 'NOVA Framework - Sistema de Notificações'
author 'NOVA Development'
version '2.0.0'
lua54 'yes'

shared_scripts {
    'config/config.lua',
}

client_scripts {
    'client/main.lua',
}

server_scripts {
    'server/main.lua',
}

ui_page 'dist/index.html'

files {
    'dist/index.html',
    'dist/assets/notify.css',
    'dist/assets/notify.js',
}

dependencies {
    'nova_core',
}
