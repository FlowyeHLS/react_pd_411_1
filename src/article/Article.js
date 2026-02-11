import './Article.css';
import male from '../icons/male.png';
import female from '../icons/female.png';


function Article(props)
{
    let {db} = props;
    return(
      <div className='app'>
        {
          Object.keys(db).map(
            elem =>
            {
              return (
                <div key={elem} className='card'>
                  <img src={db[elem].photo} alt="photo" />
                  <div className='name'>
                    {db[elem].name} {db[elem].surname}
                  </div>
                  <div className='gender'>
                    <img src={db[elem].pol === 'male' ? male : female } alt="Gender"/>
                  </div>
                  <div className='age'>
                    {db[elem].age}
                  </div>
                </div>
              )
            }
          )
        }
      </div>
    );
    // return(
    //     <article>
    //       <p>
    //         Lorem ipsum dolor sit amet, consectetur adipisicing elit. Repudiandae debitis nemo officiis voluptatibus? Reiciendis numquam, excepturi atque, optio accusantium dolor dolore ipsam magni totam, quasi maxime itaque tempora ipsa iusto.
    //       </p>
    //       {/* Alt+Shift+ArrowDown - duplicate */}
    //       <p>
    //         Lorem ipsum dolor sit amet, consectetur adipisicing elit. Repudiandae debitis nemo officiis voluptatibus? Reiciendis numquam, excepturi atque, optio accusantium dolor dolore ipsam magni totam, quasi maxime itaque tempora ipsa iusto.
    //       </p>
    //       <p>
    //         Lorem ipsum dolor sit amet, consectetur adipisicing elit. Repudiandae debitis nemo officiis voluptatibus? Reiciendis numquam, excepturi atque, optio accusantium dolor dolore ipsam magni totam, quasi maxime itaque tempora ipsa iusto.
    //       </p>
    //       <p>
    //         Lorem ipsum dolor sit amet, consectetur adipisicing elit. Repudiandae debitis nemo officiis voluptatibus? Reiciendis numquam, excepturi atque, optio accusantium dolor dolore ipsam magni totam, quasi maxime itaque tempora ipsa iusto.
    //       </p>
    //       <p>
    //         Lorem ipsum dolor sit amet, consectetur adipisicing elit. Repudiandae debitis nemo officiis voluptatibus? Reiciendis numquam, excepturi atque, optio accusantium dolor dolore ipsam magni totam, quasi maxime itaque tempora ipsa iusto.
    //       </p>
    //   </article>
    // );
}
export default Article;