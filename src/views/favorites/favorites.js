import onChange from "on-change"

import { AbstractView } from "../../common/view"
import { Header } from "../../components/header/header"
import { FavoritesList } from "../../components/favoritesList/favoritesList"

export class FavoritesView extends AbstractView {
  constructor(appState, parentState) {
    super()
    this.appState = appState
    this.parentState = parentState
    this.appState = onChange(this.appState, this.appStateHook.bind(this))
    this.setTitle("Favorites")
  }

  destroy() {
    onChange.unsubscribe(this.appState)
  }

  appStateHook(path) {
    if (path === "favorites") {
      this.render()
    }
  }

  render() {
    const main = document.createElement("div")

    main.append(new FavoritesList(this.appState).render())
    this.app.innerHTML = ""
    this.app.appendChild(main)
    this.renderHeader()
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
