import {Routes, Route} from 'react-router-dom';
import'./style.css';

function News() {
    return (
        <p><h1>News</h1></p>
    )
}

function About() {
    return (
        <h1>"Южный федеральный университет"</h1>
    )
}

function Contacts() {
    return (
        <h2>8 (800) 555 - 35 - 35</h2>
    )
}

export function Main(){
    return (
        <div class="main">
            <div class="main_container">
                <section class="flex-center"><img src="https://avatars.mds.yandex.net/i?id=edb89b716cefaaa4e707864547a8a570_l-4055838-images-thumbs&n=13" width={200} alt="cat"></img></section>
                <article class="flex-center">
                    <Routes>
                        <Route path='/news' element={<News />} />
                        <Route path='/about' element={<About />} />
                        <Route path='/contact' element={<Contacts />} />
                        <Route path='*' element={<h3>Некоректная ссылка</h3>} />
                    </Routes>
                </article>
                <aside class="flex-center">Dolmatova Valeria</aside>
            </div>
        </div>
    )
}

export default Main;