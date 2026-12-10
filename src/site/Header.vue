<template>
  <header class="header-header">
    <nav class="header-nav">
      <a class="header-site-title-link" href="/">
        TERUSI&apos;s Blog
      </a>
      <div class="header-right">
        <div class="header-icon-links">
          <a class="header-icon-button" href="https://x.com/TERUSI1201" aria-label="X" target="_blank" rel="noopener noreferrer">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
              <path d="M23 3a10.9 10.9 0 01-3.14 1.53A4.48 4.48 0 0012 7v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5A4.5 4.5 0 0023 3z" fill="currentColor" />
            </svg>
          </a>

          <a class="header-icon-button" href="https://github.com/ShionTerunaga" aria-label="GitHub" target="_blank" rel="noopener noreferrer">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
              <path d="M12 .5a12 12 0 00-3.79 23.4c.6.1.82-.26.82-.58v-2.2c-3.34.73-4.04-1.6-4.04-1.6-.55-1.4-1.34-1.77-1.34-1.77-1.1-.75.08-.74.08-.74 1.2.08 1.83 1.23 1.83 1.23 1.08 1.85 2.83 1.32 3.52 1 .1-.78.42-1.32.76-1.62-2.66-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.12-.3-.54-1.52.12-3.17 0 0 1.01-.32 3.3 1.23A11.5 11.5 0 0112 6.8c1.02.01 2.05.14 3.02.4 2.28-1.55 3.29-1.23 3.29-1.23.66 1.65.24 2.87.12 3.17.77.84 1.24 1.91 1.24 3.22 0 4.61-2.82 5.62-5.5 5.92.43.37.81 1.1.81 2.22v3.29c0 .32.22.69.82.57A12 12 0 0012 .5z" fill="currentColor" />
            </svg>
          </a>

          <a class="header-icon-button" href="https://new-site-2024.vercel.app/" aria-label="Website" target="_blank" rel="noopener noreferrer">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-link-icon lucide-link"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>
          </a>
        </div>
      </div>
    </nav>
  </header>
</template>

<style scoped>
.header-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-inline: 5vw;
  height: 66px;
  position: fixed;
  inset: 0 0 auto;
  z-index: 100;
  background-color: transparent;
  backdrop-filter: blur(10px) saturate(120%);
  -webkit-backdrop-filter: blur(10px) saturate(120%);
  border-bottom: 1px solid rgba(255,255,255,0.06);
}

.header-nav {
  display: flex;
  align-items: center;
  width: 100%;
}

.header-right {
  display: flex;
  align-items: center;
  margin-left: auto;
}

.header-site-title-link {
  margin: 0;
  font-size: 1rem;
  font-weight: 700;
  color: #fff;
  text-decoration: none;
  letter-spacing: 0.02em;
  transition: opacity 160ms ease;
}

.header-site-title-link:hover {
  opacity: 0.85;
}

.header-icon-links {
  display: flex;
  gap: 8px;
  align-items: center;
}

.header-icon-button {
  width: 40px;
  height: 40px;
  display: grid;
  place-items: center;
  border-radius: 10px;
  color: inherit;
  background: linear-gradient(180deg, rgba(255,255,255,0.22), rgba(255,255,255,0.06));
  border: 1px solid rgba(0,0,0,0.06);
  transition: transform 160ms ease, box-shadow 160ms ease, background 160ms ease;
}

.header-icon-button:hover {
  box-shadow: 0 0 15px 4px skyBlue;
  transform: none;
}
</style>
