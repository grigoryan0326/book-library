import { AbstractView } from "../../common/view"
import onChange from "on-change"
import { Header } from "../../components/header/header"
import { Search } from "../../components/search/search"
import { CardList } from "../../components/cardList/cardList"

export class MainView extends AbstractView {
  state = {
    list: [],
    loading: false,
    searchQuery: "",
    offset: 0,
  }

  constructor(appState) {
    super()
    this.appState = appState
    this.appState = onChange(this.appState, this.appStateHook.bind(this))
    this.state = onChange(this.state, this.stateHook.bind(this))
    this.setTitle("Search Books")
  }

  appStateHook(path) {
    if (path === "favorites") {
      console.log("fav")
    }
  }

  async loadList(query, offset = 10) {
    const res = await fetch(
      `https://openlibrary.org/search.json?q=${query}&offset=${offset}`
    )
    const data = await res.json()
    return data
  }

  async stateHook(path) {
    if (path === "searchQuery") {
      this.state.loading = true
      const data = await this.loadList(
        this.state.searchQuery,
        this.state.offset
      )
      this.state.loading = false
      this.state.list = data.docs
    }

    if (path === "list") {
      console.log("list updated");

      this.render()
    }
  }

  render() {
    const main = document.createElement("div")
    main.append(new Search(this.state).render())
    main.append(new CardList(this.appState, this.state).render())
    this.app.innerHTML = ""
    this.app.appendChild(main)
    this.renderHeader()
  }

  renderHeader() {
    const header = new Header(this.appState).render()
    this.app.prepend(header)
  }
}
