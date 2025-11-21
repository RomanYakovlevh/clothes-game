import { defineStore } from 'pinia'
import items from '../data/items.json'

function peakScore(maxpoints, peak_x, narrowness, x) {
  let res = 0

  x = x * narrowness
  peak_x = peak_x * narrowness

  if (x >= peak_x) {
    res = 2**(peak_x - x)
  } else {
    res = 2**(x - peak_x)
  }

  return res * maxpoints
}

export function swagScoreF(cart, log = false) {
  const allColors = cart.flatMap((i) => i.colors)
      const uniqueColors = [...new Set(allColors)]
      const colorScore = peakScore(20, 2, 1, uniqueColors.length)

      const itemCountScore = peakScore(20, 7, 0.3, cart.length)

      const allStyles =  cart.flatMap((i) => i.styles)
      const styleHashMap = new Map()
      allStyles.forEach(x => {
        if (styleHashMap.has(x)) {
          const v = styleHashMap.get(x)
          styleHashMap.set(x, v+1)
        } else {
          styleHashMap.set(x, 1)
        }
      })

      const styleMaxVal = Math.max(...styleHashMap.values())
      const styleScore = peakScore(20, 7, 0.3, styleMaxVal)

      if(log) {
        console.log("uniqueColors: " + uniqueColors)
        console.log("colorScore: " + colorScore)

        console.log("itemCountScore: " + itemCountScore)

        console.log("styleHasMap: " + [...styleHashMap])
        console.log("styleScore: " + styleScore)
      }


      return Math.ceil(colorScore + itemCountScore + styleScore)
}

export const useStore = defineStore('store', {
  state: () => ({
    items: items,
    cart: [],
    scoreboard: []
  }),
  getters: {
    swagScore(state) {
      return swagScoreF(state.cart, true)
    },
    totalCost(state) {
      const priceArr = state.cart.map((x) => x.price)
      if (priceArr.length >= 1) {
        return Math.round(priceArr.reduce((acc, p) => acc + p) * 100) / 100
      } else {
        return 0
      }
    }
  },
  actions: {
    addToCart(item) {
      if (!this.cart.includes(item)) this.cart.push(item)
    },
    removeFromCart(item) {
      this.cart = this.cart.filter((i) => i.id !== item.id)
    },
    addScore() {
      this.scoreboard.push({swag_score: this.swagScore, total_cost: this.totalCost})

      this.cart = []

    }
  },
})
