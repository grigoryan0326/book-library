import { DivComponent } from "../../common/div-component"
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
      <div class="cardList__wrapper">
        Found ${this.parentState.list?.length || 0} results
      </div>
      `
    return this.el
  }
}
