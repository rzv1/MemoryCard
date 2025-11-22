import { useState, useEffect } from 'react'
import './App.css'
import { Card } from './Card.jsx'

async function getImages(){
    const page = Math.floor(Math.random() * 20) + 1;
    try {
        const data = await fetch(`https://api.pexels.com/v1/search?query=sports_car&per_page=12&page=${page}&size=small`,
            {headers: {Authorization: "WROigqAu5YudxOWR6k68LLYY5o2Ea6JIBdzlkgb5OdmZAVSS7HMY5oH"}});
        const rawImages =  await data.json();
        return rawImages.photos.map(p => ({
            id: p.id, src: p.src.medium, alt: p.alt || "", clicked: 0
        }));
    }catch(e){
        console.log(e);
    }
}

function App() {
  let [images, setImages] = useState([]);
  let [score, setScore] = useState(0);

  useEffect(() => {
      (async () => {
          const imgs = await getImages();
          setImages(imgs);
      })();
  }, [])

    function handleClick(e){
        const id = Number(e.currentTarget.getAttribute("data-id"));
        const img = images.find((i) => i.id === id);
        if(img.clicked === 1){
            const newImages = images.map(i => ({...i, clicked: 0}));
            setImages(shuffle(newImages));
            setScore(0);
        }
        else{
            const newImages = images.map(i => i.id === id ? {...i, clicked: 1} : i);
            setImages(shuffle(newImages));
            setScore(score + 1);
        }
    }

    function shuffle(copy){
      for(let m = copy.length - 1; m > 0; m--) {
            const i = Math.floor(Math.random() * (m+1));
            [copy[m], copy[i]] = [copy[i], copy[m]];
        }
      return copy;
    }

  return (
    <>
        <div className="cardContainer">
        {images.map((image) => {
            return(
            <Card key={image.id} data={image.id} image={image.src} alt={image.alt} onClick={handleClick}/>
            )
        })}
        </div>
        <h1>
            Your score is {score}
        </h1>
    </>
  )
}

export default App
