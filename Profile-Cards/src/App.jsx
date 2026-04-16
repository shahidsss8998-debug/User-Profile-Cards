import React from 'react'
import Card from './components/Card'

const App = () => {

  const cardDetails = [
    {
      "name": "Arjun Mehta",
      "image": "https://randomuser.me/api/portraits/men/32.jpg",
      "about": "Passionate frontend developer who loves crafting smooth user experiences.",
      "post": 13,
      "followers": 1280,
      "following": 340
    },
    {
      "name": "Priya Sharma",
      "image": "https://randomuser.me/api/portraits/women/45.jpg",
      "about": "HR specialist focused on building strong workplace culture and talent growth.",
      "post": 3,
      "followers": 980,
      "following": 410
    },
    {
      "name": "Rahul Verma",
      "image": "https://randomuser.me/api/portraits/men/76.jpg",
      "about": "Backend engineer with expertise in scalable systems and cloud infrastructure.",
      "post": 6,
      "followers": 1560,
      "following": 290
    },
    {
      "name": "Sneha Iyer",
      "image": "https://randomuser.me/api/portraits/women/68.jpg",
      "about": "Creative UI/UX designer passionate about intuitive and elegant interfaces.",
      "post": 8,
      "followers": 2100,
      "following": 530
    },
    {
      "name": "Karthik Reddy",
      "image": "https://randomuser.me/api/portraits/men/54.jpg",
      "about": "Data analyst who turns raw data into meaningful business insights.",
      "post": 5,
      "followers": 870,
      "following": 220
    },
    {
      "name": "Usman",
      "image": "https://usman-pf.netlify.app/usag.jpg.jpg",
      "about": "a passionate web developer, building user-friendly and responsive websites.",
      "post": 9,
      "followers": 1248,
      "following": 437
    }
  ]

  return (
    <div className='min-h-screen w-full bg-slate-900 text-white flex flex-col items-center p-10'>
      <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8'>
        {cardDetails.map((elem, idx) => (
          <Card 
            key={idx}
            name={elem.name} 
            image={elem.image} 
            about={elem.about} 
            post={elem.post} 
            followers={elem.followers} 
            following={elem.following} 
          />
        ))}
      </div>
    </div>
  )
}

export default App