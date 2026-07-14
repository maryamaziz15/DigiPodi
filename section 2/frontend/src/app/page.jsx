import Card from "@/components/Card";

import React from 'react'

const Home = () => {
  return (
    <div>
      <h1 className='text-4xl font-bold text-center mt-10'>Welcome to the Home Page</h1>
      <br />
      <input type="text" />
      <div className='grid grid-cols-3 gap-6 mt-10'>
        <Card title={'Card 1'} description={'This is the first card.'} buttonText={'Submit'} />
        <Card title={'Card 2'} description={'This is the second card.'} buttonText={'Learn More'} />
        <Card title={'Card 3'} description={'This is the third card.'} buttonText={'Get Started'} />
        <Card title={'Card 4'} description={'This is the fourth card.'} buttonText={'Contact Us'} />
        <Card title={'Card 5'} description={'This is the fifth card.'} buttonText={'Download'} />

      </div>
    </div>

  )
}

export default Home;