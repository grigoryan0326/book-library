import { DivComponent } from "../../common/div-component"
import { Card } from "../card/card"
import "./favoritesList.css"

export class FavoritesList extends DivComponent {
  constructor(appState) {
    super()
    this.appState = appState
  }

  render() {
    this.el.classList.add("favoritesList")

    if (this.appState.favorites.length === 0) {
      this.el.innerHTML = `<h3>No favorite books added yet</h3>`
      return this.el
    }

    this.el.innerHTML = `
        <h3>Found ${this.appState.favorites.length} favorite books</h3>
        <div class="cards__wrapper"></div>
      `

    this.appState.favorites.forEach((card) => {
      this.el
        .querySelector(".cards__wrapper")
        .appendChild(new Card(card, this.appState, "favorite").render())
    })

    return this.el
  }
}
