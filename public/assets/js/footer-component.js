class GlobalFooter extends HTMLElement {
  connectedCallback() {
    this.style.display = 'block';
    const year = new Date().getFullYear();

    this.innerHTML = `
      <footer class="site-footer">
        <svg class="absolute top-3 right-10 w-24 h-24 opacity-70 pointer-events-none hidden sm:block" viewBox="0 0 100 100" fill="none">
          <path d="M50 8 L57 38 L88 45 L57 52 L50 82 L43 52 L12 45 L43 38 Z" stroke="#1E1B2E" stroke-width="2" fill="#FEF9C3"/>
        </svg>

        <div class="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
          <div class="grid grid-cols-2 md:grid-cols-4 gap-10 mb-12">
            <div class="col-span-2 md:col-span-1">
              <a href="index.html" class="inline-flex items-center gap-2.5 mb-5 group">
                <div class="w-10 h-10 rounded-2xl bg-white border-2 border-[#1E1B2E] flex items-center justify-center shadow-[3px_3px_0_#DDD6FE] group-hover:rotate-6 transition-transform">
                  <img class="w-7 h-7 object-contain" src="assets/img/logo/icon-512.png" alt="Campus Hub Logo" />
                </div>
                <span class="font-display font-extrabold text-xl text-[#1E1B2E] tracking-tight">Campus Hub</span>
              </a>
              <p class="text-[#575366] text-sm mb-6 leading-relaxed">
                The unified operating system for modern campuses. Connecting students, retailers, societies, and spaces into one joyful digital ecosystem.
              </p>
              <div class="flex items-center gap-3">
                <a href="https://twitter.com" target="_blank" rel="noopener"
                  class="w-10 h-10 rounded-full bg-white border-2 border-[#1E1B2E] flex items-center justify-center text-[#1E1B2E] hover:bg-[#E6F4FE] hover:-translate-y-1 transition-all shadow-[2px_2px_0_rgba(30,27,46,0.14)]"
                  aria-label="Twitter">
                  <i class="fa-brands fa-twitter text-sm"></i>
                </a>
                <a href="https://facebook.com" target="_blank" rel="noopener"
                  class="w-10 h-10 rounded-full bg-white border-2 border-[#1E1B2E] flex items-center justify-center text-[#1E1B2E] hover:bg-[#F3EEFF] hover:-translate-y-1 transition-all shadow-[2px_2px_0_rgba(30,27,46,0.14)]"
                  aria-label="Facebook">
                  <i class="fa-brands fa-facebook text-sm"></i>
                </a>
                <a href="https://instagram.com" target="_blank" rel="noopener"
                  class="w-10 h-10 rounded-full bg-white border-2 border-[#1E1B2E] flex items-center justify-center text-[#1E1B2E] hover:bg-[#FCEBF4] hover:-translate-y-1 transition-all shadow-[2px_2px_0_rgba(30,27,46,0.14)]"
                  aria-label="Instagram">
                  <i class="fa-brands fa-instagram text-sm"></i>
                </a>
              </div>
            </div>

            <div>
              <h4 class="font-display font-extrabold text-[#1E1B2E] mb-4 flex items-center gap-2">
                <span class="w-2.5 h-2.5 rounded-full bg-[#C4B5FD] border border-[#1E1B2E]"></span>
                Ecosystem
              </h4>
              <ul class="space-y-3 text-sm font-medium text-[#575366]">
                <li><a href="app.html" class="hover:text-[#6D28D9] transition-colors">Campus Hub App</a></li>
                <li><a href="parcelms.html" class="hover:text-[#EA580C] transition-colors">ParcelMS</a></li>
                <li><a href="nexo.html" class="hover:text-[#059669] transition-colors">NexoPOS</a></li>
                <li><a href="one.html" class="hover:text-[#DB2777] transition-colors">One</a></li>
                <li><a href="https://tracking.campushub.my" target="_blank" rel="noopener" class="hover:text-[#0284C7] transition-colors">Parcel Tracking <i class="fa-solid fa-arrow-up-right-from-square text-[10px] ml-1 opacity-60"></i></a></li>
                <li><a href="https://docs.campushub.my" class="hover:text-[#1E1B2E] transition-colors">Developer API <i class="fa-solid fa-arrow-up-right-from-square text-[10px] ml-1 opacity-60"></i></a></li>
              </ul>
            </div>

            <div>
              <h4 class="font-display font-extrabold text-[#1E1B2E] mb-4 flex items-center gap-2">
                <span class="w-2.5 h-2.5 rounded-full bg-[#A7F3D0] border border-[#1E1B2E]"></span>
                Solutions
              </h4>
              <ul class="space-y-3 text-sm font-medium text-[#575366]">
                <li><a href="solutions.html#universities" class="hover:text-[#0284C7] transition-colors">For Universities</a></li>
                <li><a href="solutions.html#retailers" class="hover:text-[#059669] transition-colors">For Retailers</a></li>
                <li><a href="solutions.html#societies" class="hover:text-[#DB2777] transition-colors">For Student Unions</a></li>
                <li><a href="get-app.html" class="hover:text-[#6D28D9] transition-colors">Download Student App</a></li>
              </ul>
            </div>

            <div>
              <h4 class="font-display font-extrabold text-[#1E1B2E] mb-4 flex items-center gap-2">
                <span class="w-2.5 h-2.5 rounded-full bg-[#FED7AA] border border-[#1E1B2E]"></span>
                More
              </h4>
              <ul class="space-y-3 text-sm font-medium text-[#575366]">
                <li><a href="about.html" class="hover:text-[#1E1B2E] transition-colors">About</a></li>
                <li><a href="index.html#contact" class="hover:text-[#1E1B2E] transition-colors">Contact</a></li>
                <li><a href="https://policies.campushub.my" class="hover:text-[#1E1B2E] transition-colors">Policies</a></li>
              </ul>
            </div>
          </div>

          <div class="border-t-2 border-dashed border-[#1E1B2E]/15 pt-7 flex flex-col sm:flex-row justify-between items-center gap-4">
            <div class="flex flex-col text-center sm:text-left">
              <p class="text-[#575366] text-sm font-medium">© <span>${year}</span> Campus Hub Project. All rights reserved.</p>
              <a href="https://studio.qimlab.com.my" class="text-[#868296] text-xs mt-1 hover:text-[#6D28D9] transition-colors font-semibold">by QL Studio</a>
            </div>
            <div class="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border-2 border-[#1E1B2E]/20 text-xs font-bold text-[#575366]">
              <span class="w-2 h-2 rounded-full bg-[#10B981] animate-pulse"></span>
              Made for campus life
              <span class="font-doodle text-base text-[#6D28D9] ml-0.5">✦</span>
            </div>
          </div>
        </div>
      </footer>
    `;
  }
}

if (!customElements.get('global-footer')) {
  customElements.define('global-footer', GlobalFooter);
}
