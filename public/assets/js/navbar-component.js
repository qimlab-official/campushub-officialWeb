class GlobalNavbar extends HTMLElement {
  connectedCallback() {
    this.style.display = 'block';
    const activePage = this.getAttribute('active') || 'home';
    const isHome = activePage === 'home';
    const contactHref = isHome ? '#contact' : 'index.html#contact';

    this.innerHTML = `
      <header class="site-header" id="navbar">
        <nav class="max-w-7xl mx-auto" aria-label="Main Navigation">
          <div class="nav-pill px-3 sm:px-5 py-2.5 flex justify-between items-center gap-2">
            <!-- Brand -->
            <a href="index.html" class="flex items-center gap-2.5 group min-w-0 flex-shrink-0">
              <div class="w-9 h-9 rounded-full bg-[#F3EEFF] border-2 border-[#1E1B2E] flex items-center justify-center overflow-hidden transition-transform duration-300 group-hover:rotate-12 group-hover:scale-105">
                <img class="w-7 h-7 object-contain" src="assets/img/logo/icon-512.png" alt="Campus Hub Logo" />
              </div>
              <div class="flex items-center gap-1.5">
                <span class="font-display font-extrabold text-lg sm:text-xl text-[#1E1B2E] tracking-tight">Campus Hub</span>
                <span class="hidden sm:inline-block font-doodle text-sm font-bold text-[#6D28D9] -rotate-6 bg-[#FEF9C3] px-2 py-0.5 rounded-full border border-[#1E1B2E]/20">campus OS</span>
              </div>
            </a>

            <!-- Desktop Links -->
            <div class="hidden md:flex items-center gap-1">
              <a href="index.html"
                class="px-4 py-2 rounded-full text-sm font-semibold text-[#575366] hover:text-[#1E1B2E] hover:bg-[#FAF6EC] transition-all ${activePage === 'home' ? 'nav-link-active' : ''}">
                Home
              </a>

              <!-- Ecosystem Dropdown -->
              <div class="relative" id="ecosystem-dropdown-wrapper">
                <button id="ecosystem-btn" type="button"
                  class="flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-semibold text-[#575366] hover:text-[#1E1B2E] hover:bg-[#FAF6EC] transition-all cursor-pointer ${['app', 'parcelms', 'nexo', 'one'].includes(activePage) ? 'nav-link-active' : ''}"
                  aria-haspopup="true" aria-expanded="false">
                  Ecosystem
                  <i class="fa-solid fa-chevron-down text-[10px] transition-transform duration-200" id="ecosystem-chevron"></i>
                </button>
                <div id="ecosystem-dropdown" class="nav-dropdown-wrap">
                  <div class="nav-dropdown-panel">
                    <a href="app.html" class="flex items-center gap-3 px-3 py-2.5 rounded-2xl hover:bg-[#F3EEFF] transition-colors group">
                      <div class="w-9 h-9 rounded-xl bg-white border-2 border-[#1E1B2E] flex items-center justify-center flex-shrink-0 group-hover:scale-105 transition-transform">
                        <img src="assets/img/logo/icon-512.png" alt="Campus Hub" class="w-6 h-6 object-contain" />
                      </div>
                      <div>
                        <div class="text-sm font-bold text-[#1E1B2E]">Campus Hub App</div>
                        <div class="text-[11px] text-[#575366]">Core student superapp</div>
                      </div>
                    </a>
                    <a href="parcelms.html" class="flex items-center gap-3 px-3 py-2.5 rounded-2xl hover:bg-[#FFF1E2] transition-colors group mt-1">
                      <div class="w-9 h-9 rounded-xl bg-white border-2 border-[#1E1B2E] flex items-center justify-center flex-shrink-0 group-hover:scale-105 transition-transform">
                        <img src="assets/img/logo/postalhub/Icon-512.png" alt="ParcelMS" class="w-6 h-6 object-contain" />
                      </div>
                      <div>
                        <div class="text-sm font-bold text-[#1E1B2E]">ParcelMS</div>
                        <div class="text-[11px] text-[#575366]">Campus parcel management</div>
                      </div>
                    </a>
                    <a href="nexo.html" class="flex items-center gap-3 px-3 py-2.5 rounded-2xl hover:bg-[#E7FBF0] transition-colors group mt-1">
                      <div class="w-9 h-9 rounded-xl bg-white border-2 border-[#1E1B2E] flex items-center justify-center flex-shrink-0 group-hover:scale-105 transition-transform">
                        <img src="assets/img/logo/nexo_pos/icon-512.png" alt="NexoPOS" class="w-6 h-6 object-contain" />
                      </div>
                      <div>
                        <div class="text-sm font-bold text-[#1E1B2E]">NexoPOS</div>
                        <div class="text-[11px] text-[#575366]">Retail & cafe cloud POS</div>
                      </div>
                    </a>
                    <a href="one.html" class="flex items-center gap-3 px-3 py-2.5 rounded-2xl hover:bg-[#FCEBF4] transition-colors group mt-1">
                      <div class="w-9 h-9 rounded-xl bg-[#FCEBF4] border-2 border-[#1E1B2E] flex items-center justify-center flex-shrink-0 text-[#DB2777] text-sm group-hover:scale-105 transition-transform">
                        <i class="fa-solid fa-people-group"></i>
                      </div>
                      <div>
                        <div class="text-sm font-bold text-[#1E1B2E]">One</div>
                        <div class="text-[11px] text-[#575366]">Student clubs & societies</div>
                      </div>
                    </a>
                    <a href="https://tracking.campushub.my" target="_blank" rel="noopener" class="flex items-center gap-3 px-3 py-2.5 rounded-2xl hover:bg-[#E6F4FE] transition-colors group mt-1">
                      <div class="w-9 h-9 rounded-xl bg-[#E6F4FE] border-2 border-[#1E1B2E] flex items-center justify-center flex-shrink-0 text-[#0284C7] text-sm group-hover:scale-105 transition-transform">
                        <i class="fa-solid fa-magnifying-glass-location"></i>
                      </div>
                      <div>
                        <div class="text-sm font-bold text-[#1E1B2E]">Parcel Tracking <i class="fa-solid fa-arrow-up-right-from-square text-[9px] ml-0.5 opacity-60"></i></div>
                        <div class="text-[11px] text-[#575366]">tracking.campushub.my</div>
                      </div>
                    </a>
                  </div>
                </div>
              </div>

              <!-- Solutions Dropdown -->
              <div class="relative" id="solution-dropdown-wrapper">
                <button id="solution-btn" type="button"
                  class="flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-semibold text-[#575366] hover:text-[#1E1B2E] hover:bg-[#FAF6EC] transition-all cursor-pointer ${activePage === 'solutions' ? 'nav-link-active' : ''}"
                  aria-haspopup="true" aria-expanded="false">
                  Solutions
                  <i class="fa-solid fa-chevron-down text-[10px] transition-transform duration-200" id="solution-chevron"></i>
                </button>
                <div id="solution-dropdown" class="nav-dropdown-wrap">
                  <div class="nav-dropdown-panel">
                    <a href="solutions.html#universities" class="flex items-center gap-3 px-3 py-2.5 rounded-2xl hover:bg-[#E6F4FE] transition-colors">
                      <span class="w-8 h-8 rounded-xl bg-[#E6F4FE] border border-[#1E1B2E]/20 flex items-center justify-center text-[#0284C7] text-xs"><i class="fa-solid fa-building-columns"></i></span>
                      <div>
                        <div class="text-sm font-bold text-[#1E1B2E]">For Universities</div>
                        <div class="text-[11px] text-[#575366]">Unified digital campus</div>
                      </div>
                    </a>
                    <a href="solutions.html#retailers" class="flex items-center gap-3 px-3 py-2.5 rounded-2xl hover:bg-[#E7FBF0] transition-colors mt-1">
                      <span class="w-8 h-8 rounded-xl bg-[#E7FBF0] border border-[#1E1B2E]/20 flex items-center justify-center text-[#059669] text-xs"><i class="fa-solid fa-store"></i></span>
                      <div>
                        <div class="text-sm font-bold text-[#1E1B2E]">For Retailers</div>
                        <div class="text-[11px] text-[#575366]">Cafes, marts & vendors</div>
                      </div>
                    </a>
                    <a href="solutions.html#societies" class="flex items-center gap-3 px-3 py-2.5 rounded-2xl hover:bg-[#FCEBF4] transition-colors mt-1">
                      <span class="w-8 h-8 rounded-xl bg-[#FCEBF4] border border-[#1E1B2E]/20 flex items-center justify-center text-[#DB2777] text-xs"><i class="fa-solid fa-users"></i></span>
                      <div>
                        <div class="text-sm font-bold text-[#1E1B2E]">For Student Unions</div>
                        <div class="text-[11px] text-[#575366]">Clubs, societies & events</div>
                      </div>
                    </a>
                  </div>
                </div>
              </div>

              <a href="about.html"
                class="px-4 py-2 rounded-full text-sm font-semibold text-[#575366] hover:text-[#1E1B2E] hover:bg-[#FAF6EC] transition-all ${activePage === 'about' ? 'nav-link-active' : ''}">
                About
              </a>
            </div>

            <!-- Desktop Actions -->
            <div class="hidden md:flex items-center gap-2.5 flex-shrink-0">
              <a href="get-app.html" class="px-4 py-2 rounded-full text-sm font-bold text-[#1E1B2E] hover:bg-[#FEF9C3] border border-transparent hover:border-[#1E1B2E]/20 transition-all">
                <i class="fa-solid fa-mobile-screen-button mr-1.5 text-[#6D28D9]"></i>Get App
              </a>
              <a href="${contactHref}" class="btn-ink px-5 py-2 text-sm">
                Get Started
                <i class="fa-solid fa-arrow-right text-xs"></i>
              </a>
            </div>

            <!-- Mobile Hamburger -->
            <button id="mobile-menu-btn" type="button"
              class="md:hidden w-10 h-10 rounded-full border-2 border-[#1E1B2E] bg-[#FEF9C3] flex items-center justify-center text-[#1E1B2E] hover:bg-[#FDE047] transition-colors cursor-pointer"
              aria-label="Toggle Menu" aria-expanded="false">
              <i class="fa-solid fa-bars text-base" id="menu-icon"></i>
            </button>
          </div>

          <!-- Mobile Drawer -->
          <div id="mobile-menu"
            class="hidden md:hidden mt-3 bg-white border-2 border-[#1E1B2E] rounded-3xl p-4 flex-col space-y-1 shadow-[5px_6px_0_rgba(30,27,46,0.12)] opacity-0 transition-all duration-200">
            <a href="index.html" class="flex items-center justify-between px-4 py-3 rounded-2xl text-sm font-bold text-[#1E1B2E] hover:bg-[#F3EEFF]">
              <span>Home</span>
              <i class="fa-solid fa-house text-xs text-[#6D28D9]"></i>
            </a>
            <div>
              <button id="mob-ecosystem-btn" type="button"
                class="w-full flex items-center justify-between px-4 py-3 rounded-2xl text-sm font-bold text-[#1E1B2E] hover:bg-[#FAF6EC]"
                aria-expanded="false">
                <span>Ecosystem</span>
                <i class="fa-solid fa-chevron-down text-xs transition-transform duration-200" id="mob-ecosystem-chevron"></i>
              </button>
              <div id="mob-ecosystem-submenu" class="hidden flex-col pl-4 pr-2 pb-1 space-y-1">
                <a href="app.html" class="flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm font-semibold text-[#575366] hover:text-[#1E1B2E] hover:bg-[#F3EEFF]">
                  <img src="assets/img/logo/icon-512.png" alt="" class="w-5 h-5" /> Campus Hub App
                </a>
                <a href="parcelms.html" class="flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm font-semibold text-[#575366] hover:text-[#1E1B2E] hover:bg-[#FFF1E2]">
                  <img src="assets/img/logo/postalhub/Icon-512.png" alt="" class="w-5 h-5" /> ParcelMS
                </a>
                <a href="nexo.html" class="flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm font-semibold text-[#575366] hover:text-[#1E1B2E] hover:bg-[#E7FBF0]">
                  <img src="assets/img/logo/nexo_pos/icon-512.png" alt="" class="w-5 h-5" /> NexoPOS
                </a>
                <a href="one.html" class="flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm font-semibold text-[#575366] hover:text-[#1E1B2E] hover:bg-[#FCEBF4]">
                  <i class="fa-solid fa-people-group text-[#DB2777] w-5 text-center"></i> One
                </a>
                <a href="https://tracking.campushub.my" target="_blank" rel="noopener" class="flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm font-semibold text-[#575366] hover:text-[#1E1B2E] hover:bg-[#E6F4FE]">
                  <i class="fa-solid fa-magnifying-glass-location text-[#0284C7] w-5 text-center"></i> Parcel Tracking
                </a>
              </div>
            </div>
            <div>
              <button id="mob-solution-btn" type="button"
                class="w-full flex items-center justify-between px-4 py-3 rounded-2xl text-sm font-bold text-[#1E1B2E] hover:bg-[#FAF6EC]"
                aria-expanded="false">
                <span>Solutions</span>
                <i class="fa-solid fa-chevron-down text-xs transition-transform duration-200" id="mob-solution-chevron"></i>
              </button>
              <div id="mob-solution-submenu" class="hidden flex-col pl-4 pr-2 pb-1 space-y-1">
                <a href="solutions.html#universities" class="px-3 py-2.5 rounded-xl text-sm font-semibold text-[#575366] hover:text-[#1E1B2E] hover:bg-[#E6F4FE]">For Universities</a>
                <a href="solutions.html#retailers" class="px-3 py-2.5 rounded-xl text-sm font-semibold text-[#575366] hover:text-[#1E1B2E] hover:bg-[#E7FBF0]">For Retailers</a>
                <a href="solutions.html#societies" class="px-3 py-2.5 rounded-xl text-sm font-semibold text-[#575366] hover:text-[#1E1B2E] hover:bg-[#FCEBF4]">For Student Unions</a>
              </div>
            </div>
            <a href="about.html" class="flex items-center justify-between px-4 py-3 rounded-2xl text-sm font-bold text-[#1E1B2E] hover:bg-[#FAF6EC]">
              <span>About</span>
              <i class="fa-solid fa-heart text-xs text-[#DB2777]"></i>
            </a>
            <div class="pt-3 mt-2 border-t-2 border-dashed border-[#1E1B2E]/10 grid grid-cols-2 gap-2">
              <a href="get-app.html" class="btn-pastel py-2.5 text-sm">Get App</a>
              <a href="${contactHref}" class="btn-ink py-2.5 text-sm">Get Started</a>
            </div>
          </div>
        </nav>
      </header>
    `;

    if (typeof window.initCampusNavbar === 'function') {
      window.initCampusNavbar(this);
    }
  }
}

if (!customElements.get('global-navbar')) {
  customElements.define('global-navbar', GlobalNavbar);
}
