import React, { useEffect, useState } from 'react'
import Project from './../Project'

import Clap from '../../sounds/clap.wav'
import Hihat from '../../sounds/hihat.wav'
import Kick from '../../sounds/kick.wav'
import Openhat from '../../sounds/openhat.wav'
import Boom from '../../sounds/boom.wav'
import Ride from '../../sounds/ride.wav'
import Snare from '../../sounds/snare.wav'
import Tom from '../../sounds/tom.wav'
import Tink from '../../sounds/tink.wav'
``
const Keys = () => {

  const [Key, setKey] = useState([
    { code: "KeyA", letter: "A", sound: Clap, name: "Clap" },
    { code: "KeyS", letter: "S", sound: Hihat, name: "Hihat" },
    { code: "KeyD", letter: "D", sound: Kick, name: "Kick" },
    { code: "KeyF", letter: "F", sound: Openhat, name: "Openhat" },
    { code: "KeyG", letter: "G", sound: Boom, name: "Boom" },
    { code: "KeyH", letter: "H", sound: Ride, name: "Ride" },
    { code: "KeyJ", letter: "J", sound: Snare, name: "Snare" },
    { code: "KeyK", letter: "K", sound: Tom, name: "Tom" },
    { code: "KeyL", letter: "L", sound: Tink, name: "Tink" },
  ]);

  function makeSound(KeyCode) {
    const newSound = Key.find((k) => k.code === KeyCode);
    if (newSound) {
      new Audio(newSound.sound).play();
    }
  }

  useEffect(() => {
    const handleKeyDown = (e) => {
      makeSound(e.code);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);


  return (<>
    <h2 className='text-center font-extrabold text-6xl p-10'>Drum kit</h2>
    <div className='container'>
      <div className="row">
        <div className='flex justify-center ms-52 mt-60 mx-auto'>
          {Key.map((keysDetails) => <Project keysDetails={keysDetails} makeSound={makeSound} />)}
        </div>

      </div>

    </div>
  </>
  )
}

export default Keys

