class ImbaUI {
  constructor() {
    this.currentTheme = localStorage.getItem("imba-theme") || "light"
    this.init()
  }

  init() {
    this.setupTheme()
    this.setupNavigation()
    this.setupCodeCopy()
    this.setupEventListeners()
  }

  setupTheme() {
    document.documentElement.setAttribute("data-theme", this.currentTheme)
    this.updateThemeToggle()
  }

  toggleTheme() {
    this.currentTheme = this.currentTheme === "light" ? "dark" : "light"
    localStorage.setItem("imba-theme", this.currentTheme)
    document.documentElement.setAttribute("data-theme", this.currentTheme)
    this.updateThemeToggle()
  }

  updateThemeToggle() {
    const toggles = document.querySelectorAll(".theme-toggle")
    toggles.forEach((toggle) => {
      if (this.currentTheme === "dark") {
        toggle.classList.add("dark")
      } else {
        toggle.classList.remove("dark")
      }
    })
  }

  setupNavigation() {
    const navLinks = document.querySelectorAll(".navbar-link")
    navLinks.forEach((link) => {
      const href = link.getAttribute("href")
      const currentPage = window.location.pathname.split("/").pop() || "index.html"

      if (href === currentPage || (currentPage === "" && href === "index.html")) {
        link.classList.add("active")
      } else {
        link.classList.remove("active")
      }
    })
  }

  setupCodeCopy() {
    const copyButtons = document.querySelectorAll(".code-copy-btn")
    copyButtons.forEach((btn, index) => {
      btn.addEventListener("click", (e) => {
        e.preventDefault()
        e.stopPropagation()
        const codeBlock = btn.closest(".code-block")
        const code = codeBlock.querySelector("pre").textContent

        navigator.clipboard.writeText(code).then(() => {
          const originalText = btn.textContent
          btn.textContent = "Скопировано!"
          btn.classList.add("copied")

          setTimeout(() => {
            btn.textContent = originalText
            btn.classList.remove("copied")
          }, 2000)
        })
      })
    })
  }

  setupEventListeners() {
    const themeToggles = document.querySelectorAll(".theme-toggle")
    themeToggles.forEach((toggle) => {
      toggle.addEventListener("click", () => this.toggleTheme())
    })
  }

  showNotification(message, type = "info") {
    const notification = document.createElement("div")
    notification.className = `alert alert-${type}`
    notification.textContent = message

    document.body.appendChild(notification)

    setTimeout(() => {
      notification.remove()
    }, 3000)
  }
}

// Initialize on page load
document.addEventListener("DOMContentLoaded", () => {
  window.imbaUI = new ImbaUI()
})
