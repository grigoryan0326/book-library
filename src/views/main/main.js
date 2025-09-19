import onChange from "on-change"

import { AbstractView } from "../../common/view"
import { Header } from "../../components/header/header"
import { Search } from "../../components/search/search"
import { CardList } from "../../components/cardList/cardList"

export class MainView extends AbstractView {
  constructor(appState, partentState) {
    super()
    this.appState = appState
    this.partentState = partentState
    this.appState = onChange(this.appState, this.appStateHook.bind(this))
    this.partentState = onChange(this.partentState, this.stateHook.bind(this))
    this.setTitle("Search Books")
  }

  destroy() {
    onChange.unsubscribe(this.partentState)
    onChange.unsubscribe(this.appState)
  }

  async loadList(query, page = 1) {
    try {
      const res = await fetch(
        `https://openlibrary.org/search.json?q=${query}&page=${page}`
      )
      if (!res.ok) {
        throw new Error("Failed to fetch data")
      }

      const result = await res.json()
      return result
    } catch (error) {
      console.error(error)
    }
  }

  appStateHook(path) {
    if (path === "favorites") {
      this.renderHeader()
    }
  }

  async stateHook(path) {
    if (path === "searchQuery") {
      this.partentState.loading = true
      try {
        const data = await this.loadList(this.partentState.searchQuery)
        this.partentState.list = data.docs
        this.partentState.numFound = data.numFound
      } catch (err) {
        console.error("Failed to load list:", err)
        this.partentState.list = []
        this.partentState.numFound = 0
      } finally {
        this.partentState.loading = false
      }
    }

    if (path === "list" || path === "loading") {
      this.render()
    }
  }

  render() {
    const main = document.createElement("main")
    main.append(new Search(this.partentState).render())
    main.append(new CardList(this.appState, this.partentState).render())

    this.app.innerHTML = ""
    this.app.appendChild(main)
    this.renderHeader()
    this.renderBackToTop()
  }

  renderBackToTop() {
    const backToTopEl = document.createElement("div")
    const scrollY = window.scrollY || 1
    const appHeight = this.app.offsetHeight
    const x = appHeight / scrollY > 2
    backToTopEl.classList.add("backToTop")
    backToTopEl.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#fafafa"><path d="M320-440v-287L217-624l-57-56 200-200 200 200-57 56-103-103v287h-80ZM600-80 400-280l57-56 103 103v-287h80v287l103-103 57 56L600-80Z"/></svg>`
    backToTopEl.addEventListener("click", () => {
      const scrollY = window.scrollY
      const appHeight = this.app.offsetHeight
      const x = appHeight / scrollY > 2
      if (x) {
        window.scrollTo({ top: appHeight, behavior: "smooth" })
      } else {
        window.scrollTo({ top: 0, behavior: "smooth" })
      }
    })
    this.app.appendChild(backToTopEl)
  }

  renderHeader() {
    const oldHeader = this.app.querySelector(".header")
    if (oldHeader) {
      oldHeader.remove()
    }
    const header = new Header(this.appState).render()
    this.app.prepend(header)
  }
}
