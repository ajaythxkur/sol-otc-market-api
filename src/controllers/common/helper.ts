import dayjs from "dayjs"
import _ from "lodash"

const toFixed2Dec = (number: number): number => {
    return Number(number.toFixed(2))
}
export const getTokenEveryAmount = (
    offers: any,
  ): {
    last_price: number
    last_price_change: number | null
    vol24hr: number
    vol24hr_change: number | null
    volAll: number
  } => {
    if (!_.isArray(offers)) {
      return {
        last_price: 0,
        last_price_change: null,
        vol24hr: 0,
        vol24hr_change: null,
        volAll: 0,
      }
    }
    const firstOffer = offers?.at(0)
    const currPrice = firstOffer ? firstOffer.account.markPrice : 0
    const secondOffer = offers?.at(1)
    const prevPrice = secondOffer ? secondOffer.account.markPrice : 0
    const last_price_change =
      prevPrice != 0 ? ((currPrice - prevPrice) / prevPrice) * 100 : null
    
    // 24 hr
    const groupedPerDayOffers = _.groupBy(offers, (offer) => {
      return dayjs.unix(Number(offer.account.createdAt)).format('YYYY-MM-DD')
    })
    const perDaySum = _.mapValues(groupedPerDayOffers, (dayOffers) => {
      return _.sumBy(
        dayOffers,
        (offer) => offer.account.markPrice * Number(offer.account.amount),
      )
    })
    const today = dayjs().subtract(1, "day").format('YYYY-MM-DD')
    const yesterday = dayjs().format('YYYY-MM-DD') // NEED FIX
    const volume24hr = perDaySum[today] || 0
    const offerSumYesterday = perDaySum[yesterday] || 0    
    const volume24hrChange =
      offerSumYesterday !== 0
        ? ((volume24hr - offerSumYesterday) / offerSumYesterday) * 100
        : null
    //ALL
    const volumeOverall = _.reduce(
      offers,
      (curr, next) => {
        return curr + next.account.markPrice * Number(next.account.amount)
      },
      0,
    )
    return {
      last_price: toFixed2Dec(currPrice),
      last_price_change: last_price_change
        ? toFixed2Dec(last_price_change)
        : null,
      vol24hr: toFixed2Dec(volume24hr),
      vol24hr_change: volume24hrChange ? toFixed2Dec(volume24hrChange) : null,
      volAll: toFixed2Dec(volumeOverall),
    }
  }
  