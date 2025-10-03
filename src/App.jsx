import { useState } from "react";
import { useForm } from "react-hook-form";
import "./App.css";

function App() {
  const [strawberryCounter, setStrawberryCounter] = useState(0);
  const [bananaCounter, setBananaCounter] = useState(0);
  const [appleCounter, setAppleCounter] = useState(0);
  const [kiwiCounter, setKiwiCounter] = useState(0);

  const { register, handleSubmit, formState: {errors} } = useForm({mode: "onBlur"});

  const handleReset = () => {
    setAppleCounter(0);
    setBananaCounter(0);
    setKiwiCounter(0);
    setStrawberryCounter(0);
  };
  const onFormSubmit = (data) => {

    console.log(data);
  }

  return (
    <>
      <div className="container">
        <div className="fruit-container">
          <h1>🍓 Aardbeien</h1>
          <button
            onClick={() =>
              setStrawberryCounter(Math.max(0, strawberryCounter - 1))
            }
          >
            -
          </button>
          <h1>{strawberryCounter}</h1>
          <button onClick={() => setStrawberryCounter(strawberryCounter + 1)}>
            +
          </button>
        </div>
        <div className="fruit-container">
          <h1>🍌 Bananen</h1>
          <button
            onClick={() => setBananaCounter(Math.max(0, bananaCounter - 1))}
          >
            -
          </button>
          <h1>{bananaCounter}</h1>
          <button onClick={() => setBananaCounter(bananaCounter + 1)}>+</button>
        </div>
        <div className="fruit-container">
          <h1>🍎 Appels</h1>
          <button
            onClick={() => setAppleCounter(Math.max(0, appleCounter - 1))}
          >
            -
          </button>
          <h1>{appleCounter}</h1>
          <button onClick={() => setAppleCounter(appleCounter + 1)}>+</button>
        </div>
        <div className="fruit-container">
          <h1>🥝 Kiwi's</h1>
          <button onClick={() => setKiwiCounter(Math.max(0, kiwiCounter - 1))}>
            -
          </button>
          <h1>{kiwiCounter}</h1>
          <button onClick={() => setKiwiCounter(kiwiCounter + 1)}>+</button>
        </div>
        <button className="reset-button" onClick={handleReset}>
          Reset
        </button>
      </div>

      <form onSubmit={handleSubmit(onFormSubmit)}>
        <label htmlFor="firstName">Voornaam</label>
        <input
          type="text"
          id="firstName"
          {...register("firstName", {
            required: {
              value: true,
              message: "naam is verplicht",
            },
            minLength: {
              value: 3,
              message: "3 karakter minimaal",
            },
          })}
        />
        {errors.firstName && <p>{errors.firstName.message}</p>}

        <label htmlFor="surname">Achternaam</label>
        <input
          type="text"
          id="surname"
          {...register("surname", {
            required: {
              value: true,
              message: "Acternaam is verplicht",
            },
          })}
        />
        {errors.surname && <p>{errors.surname.message}</p>}

        <label htmlFor="age">Leeftijd</label>
        <input type="number" id="age" {...register("age")} />

        <label htmlFor="postcode">Postcode</label>
        <input type="text" id="postcode" {...register("postcode")} />

        <label htmlFor="deliverFrequancy"></label>
        <select {...register("deliverFrequancy")} id="deliverFrequancy">
          <option value="every-week">iedere week</option>
          <option value="every-other-week">om de week</option>
          <option value="every-month">iedere maand</option>
        </select>
        

        <label>
          <input type="radio" {...register("deliveryTime")} value="day-time" />
          Overdag
        </label>
        
        <label>
          <input type="radio" {...register("deliveryTime")} value="evening" />
          &apos;s avonds
        </label>

        <label>Opmerkingen<textarea {...register("comments")}></textarea></label>

        <label>
          
          <input
            type="checkbox"
            {...register("termsAndConditions", {
              required: "akkoord met de voorwaarden zijn is verplicht"
            })}
          />
          
          Ik ga akkoord met de voorwaarden</label>
        {errors.termsAndConditions && <p>{errors.termsAndConditions.message}</p>}

        <button type="submit">Verzend</button>
      </form>
    </>
  );
}

export default App;
