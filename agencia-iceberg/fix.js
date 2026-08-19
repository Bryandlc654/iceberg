const fs = require('fs');
let content = fs.readFileSync('src/pages/index.astro', 'utf8');

// Add Blog to navbar
content = content.replace(
    '<a href="/#proyectos" class="hover:text-[#f39200] transition-colors">Proyectos</a>',
    '<a href="/proyectos" class="hover:text-[#f39200] transition-colors">Proyectos</a>\n\t\t\t\t<a href="/blog" class="hover:text-[#f39200] transition-colors">Blog</a>'
);

// Fix other links to /proyectos
content = content.replace(/href="\/#proyectos"/g, 'href="/proyectos"');
content = content.replace(/href="#proyectos"/g, 'href="/proyectos"');

// Fix 'Ver Más Proyectos' button
content = content.replace(
    '<a class="inline-flex items-center bg-[#f39200] text-white rounded-full pl-2 pr-6 py-2 hover:bg-[#e58100] transition-colors group shadow-lg shadow-[#f39200]/20" href="#">',
    '<a class="inline-flex items-center bg-[#f39200] text-white rounded-full pl-2 pr-6 py-2 hover:bg-[#e58100] transition-colors group shadow-lg shadow-[#f39200]/20" href="/proyectos">'
);

// Delete the second and third project cards and replace first card with Kiwilimon
const projectsStartStr = '<!-- Main Project Card 1 -->';
const projectsEndStr = '</div>\r\n\t\t</div>\r\n\t\t</div>\r\n\t\t</section>';
const startIndex = content.indexOf(projectsStartStr);
const endIndex = content.indexOf(projectsEndStr);

if (startIndex !== -1 && endIndex !== -1) {
    const kiwilimonCard = <!-- Main Project Card 1 -->
			<div class="glass-card-portfolio rounded-3xl overflow-hidden border border-[#201C4E]/10 transition-transform hover:-translate-y-2 duration-300 z-10 sticky top-32">
				<!-- Image Container -->
				<div class="relative h-80 w-full overflow-hidden group">
					<img alt="Kiwilimón Helados" class="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" src="/projects/web/kiwi.png"/>
					<div class="absolute inset-0 bg-gradient-to-t from-[#201C4E]/80 to-transparent opacity-60"></div>
					<!-- Top Tags -->
					<div class="absolute top-6 left-6 flex gap-2">
						<div class="bg-white/95 backdrop-blur-md px-4 py-1.5 rounded-full border border-white/20 shadow-sm">
							<span class="text-xs font-black tracking-wide text-[#201C4E] uppercase">Diseño Web</span>
						</div>
					</div>
				</div>
				<!-- Card Content -->
				<div class="p-8 relative bg-white">
					<!-- Floating Stats Badge -->
					<div class="absolute -top-12 right-8 bg-white rounded-2xl shadow-xl border border-[#201C4E]/5 p-4 flex items-center gap-4">
						<div class="w-12 h-12 rounded-full bg-[#fef4e5] flex items-center justify-center">
							<svg class="w-6 h-6 text-[#f39200]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7"></path></svg>
						</div>
						<div>
							<div class="text-2xl font-black text-[#201C4E]">2013</div>
							<div class="text-xs font-bold text-[#201C4E]/50 uppercase tracking-wider">Fundación</div>
						</div>
					</div>
					<h3 class="text-3xl font-black mb-3 text-[#201C4E]">Kiwilimón</h3>
					<p class="text-[#201C4E]/70 text-sm mb-8 font-medium max-w-md line-clamp-3">En el año 2012, en una pequeña calle transversal de la Avenida Quito, se inicia la adecuación del garaje de la familia Luna Roa, para ser transformado en un local dedicado a la venta de helado de yogurt y bebidas frías. El presupuesto era muy limitado, el producto delicioso y las ganas de emprender e innovar inmensas.</p>
					<a class="group inline-flex items-center text-[#f39200] font-bold text-sm tracking-wide uppercase" href="https://kiwilimonhelado.com/" target="_blank" rel="noopener noreferrer">
						Visitar Proyecto
						<svg class="w-5 h-5 ml-2 transform transition-transform group-hover:translate-x-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M17 8l4 4m0 0l-4 4m4-4H3"></path></svg>
					</a>
				</div>
			</div>\r\n\r\n\t\t;
    
    content = content.substring(0, startIndex) + kiwilimonCard + content.substring(endIndex);
} else {
	console.log("Could not find project boundaries.");
}

fs.writeFileSync('src/pages/index.astro', content, 'utf8');
