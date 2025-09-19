import { DivComponent } from "../../common/div-component"
import "./card.css"

export class Card extends DivComponent {
  constructor(card, appState, classNames = "") {
    super()
    this.card = card
    this.appState = appState
    this.classNames = classNames
  }

  render() {
    this.el.classList.add("cards")
    this.el.innerHTML = `
      <div class="card__item">
        <img src="/static/images/book.png" ${
          this.card.cover_i
            ? `data-src="https://covers.openlibrary.org/b/id/${this.card.cover_i}-M.jpg"`
            : ""
        }
        onload="if(this.dataset.src && this.src !== this.dataset.src){this.src=this.dataset.src;}"
        alt="cover" class="cover"/>
        <p class="author">
          ${
            this.card.author_name
              ? this.card.author_name.join(", ")
              : "Unknown Author"
          }
        </p>
        <h4 class="title">${this.card.title}</h4>
        <p class="year">First published in ${
          this.card.first_publish_year || "N/A"
        }</p>
        <p class="edition">Edition count: ${
          this.card.edition_count || "N/A"
        }</p>
        <button class="favorite-btn ${this.classNames}">
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M5 5C5 4.07953 5.74619 3.33333 6.66667 3.33333H13.3333C14.2538 3.33333 15 4.07953 15 5V17.5L10 12.5L5 17.5V5Z" stroke="#FAFAFA" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </button>
        </div>
      `

    this.el.querySelectorAll(".favorite-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const bookInFav = this.appState.favorites.find((book) => {
          return book.key === this.card.key
        })
        if (bookInFav) {
          this.appState.favorites = this.appState.favorites.filter(
            (book) => book.key !== this.card.key
          )
          btn.classList.remove("favorite")
          return
        }
        this.appState.favorites.push(this.card)
        btn.classList.add("favorite")
      })
    })
    return this.el
  }
}
