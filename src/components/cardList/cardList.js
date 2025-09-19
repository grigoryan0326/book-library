import { DivComponent } from "../../common/div-component"
import { Card } from "../card/card"
import "./cardList.css"

export class CardList extends DivComponent {
  constructor(appState, parentState) {
    super()
    this.appState = appState
    this.parentState = parentState
  }

  render() {
    this.el.classList.add("cardList")
    if (this.parentState.loading) {
      this.el.innerHTML = `<div class="loader">Loading data...</div>`
      return this.el
    }

    this.el.innerHTML = `
        <h3>Found ${this.parentState.numFound || 0} results</h3>
        <div class="cards__wrapper"></div>
      `

    this.parentState.list.forEach((card) => {
      const isFavorite = this.appState.favorites.find(
        (book) => book.key === card.key
      )
      this.el
        .querySelector(".cards__wrapper")
        .appendChild(
          new Card(card, this.appState, isFavorite ? "favorite" : "").render()
        )
    })

    return this.el
  }
}
