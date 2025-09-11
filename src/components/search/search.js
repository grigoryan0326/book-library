import { DivComponent } from "../../common/div-component"
import "./search.css"

export class Search extends DivComponent {
  constructor(state) {
    super()
    this.state = state
  }

  search() {
    const value = this.el.querySelector(".search__input").value
    this.state.searchQuery = value
    this.state.offset = 0
    this.state.list = []
    this.state.loading = true
  }

  render() {
    this.el.classList.add("search")
    this.el.innerHTML = `
      <div class="search__wrapper">
        <input
          type="text"
          class="search__input"
          placeholder="Search for books or authors..."
          value="${this.state.searchQuery ? this.state.searchQuery : ""}"
        />
        <img src="/static/images/search.svg" alt="search" />
      </div>
      <button>
        <img src="/static/images/search-btn.png" alt="search button" />
      </button>
    `
    this.el
      .querySelector("button")
      .addEventListener("click", this.search.bind(this))

    this.el.querySelector("input").addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        this.search()
      }
    })

    return this.el
  }
}
