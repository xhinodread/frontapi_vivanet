 import './App.css'
 import { TwitterFollowCard } from './TwitterFollowCard.jsx'

export function App() {


const users = [
  {
    userName: 'midudev',
    name: 'Miguel Ángel Durán',
    isFollowing: true
  },
  {
    userName: 'pheralb',
    name: 'Pablo H.',
    isFollowing: false
  },
  {
    userName: 'PacoHdezs',
    name: 'Paco Hdez',
    isFollowing: true
  },
  {
    userName: 'TMChein',
    name: 'Tomas',
    isFollowing: false
  }
]

  return (
    <section className='App'>
      <TwitterFollowCard userName='gorillaz' initialIsFollowing={true} >Jorge web</TwitterFollowCard>
      <TwitterFollowCard userName='midudev' initialIsFollowing={false} >Jorge siste</TwitterFollowCard>

      {
        users.map(({userName, name, isFollowing})=>(
          <TwitterFollowCard key={userName} userName={userName} initialIsFollowing={isFollowing} >{name}</TwitterFollowCard>
        ))
      }
      
    </section>
  )
}


