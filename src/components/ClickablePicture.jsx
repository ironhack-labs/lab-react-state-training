import {useState} from 'react'
import img from '../assets/images/maxence.png'
import glasses from '../assets/images/maxence-glasses.png'

export default function ClickablePicture() {
    const [isClicked, setIsClicked] = useState(false)
  return (
    <img src={isClicked ? glasses : img}
    onClick={() => setIsClicked(!isClicked)}
    />
  )
}
