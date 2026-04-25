const fs = require('fs');
const path = require('path');
const files = ['Home.jsx', 'Staff.jsx', 'Store.jsx', 'Forum.jsx', 'Support.jsx', 'Rules.jsx', 'Punishments.jsx'];
const dir = 'c:\\Users\\MyBook Hype AMD\\petradox-astralis-web\\src';

const routes = [
    {name: 'Home', path: '/'},
    {name: 'Forum', path: '/forum'},
    {name: 'Staff', path: '/staff'},
    {name: 'Store', path: '/store'},
    {name: 'Support', path: '/support'},
    {name: 'Rules', path: '/rules'},
    {name: 'Punishments', path: '/punishments'}
];

files.forEach(file => {
    let content = fs.readFileSync(path.join(dir, file), 'utf8');
    
    if (!content.includes('import { Link }')) {
        content = content.replace("import React from 'react';", "import React from 'react';\nimport { Link } from 'react-router-dom';");
    }
    
    routes.forEach(route => {
        const regex = new RegExp(`<a href="#" className="(nav-link\\s*active|nav-link)">${route.name}</a>`, 'g');
        content = content.replace(regex, `<Link to="${route.path}" className="$1">${route.name}</Link>`);
    });
    
    fs.writeFileSync(path.join(dir, file), content);
});
console.log('Done');
