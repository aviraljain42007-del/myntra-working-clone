import { useRef } from "react";
import { useDispatch } from "react-redux";
import { itemactions } from "../store/itemslice";

function Addnewitem() {
  const dispatch = useDispatch();
  const idelement = useRef();
  const imageelement = useRef();
  const companyelement = useRef();
  const itemnameelement = useRef();
  const originalelement = useRef();
  const currentelement = useRef();
  const discountelement = useRef();
  const returnelement = useRef();
  const deliveryelement = useRef();
  const starelement = useRef();
  const countelement = useRef();

  function handleclick() {
    dispatch(
      itemactions.addsingleItems({
        id: idelement.current.value,
        image: imageelement.current.value,
        company: companyelement.current.value,
        item_name: itemnameelement.current.value,
        original_price: Number(originalelement.current.value),
        current_price: Number(currentelement.current.value),
        discount_percentage: discountelement.current.value,
        return_period: returnelement.current.value,
        delivery_date: deliveryelement.current.value,
        rating: {
          stars: starelement.current.value,
          count: countelement.current.value,
        },
      })
    );
  }

  return (
    <div className="container">
      <label htmlFor="inputPassword5" className="form-label">
        id
      </label>
      <input
        ref={idelement}
        type="text"
        id="inputPassword5"
        className="form-control"
        aria-describedby="passwordHelpBlock"
      ></input>
      <label htmlFor="inputPassword5" className="form-label">
        image source
      </label>
      <input
        ref={imageelement}
        type="text"
        id="inputPassword5"
        className="form-control"
        aria-describedby="passwordHelpBlock"
      ></input>
      <label htmlFor="inputPassword5" className="form-label">
        company
      </label>
      <input
        ref={companyelement}
        type="text"
        id="inputPassword5"
        className="form-control"
        aria-describedby="passwordHelpBlock"
      ></input>
      <label htmlFor="inputPassword5" className="form-label">
        item_name
      </label>
      <input
        ref={itemnameelement}
        type="text"
        id="inputPassword5"
        className="form-control"
        aria-describedby="passwordHelpBlock"
      ></input>
      <label htmlFor="inputPassword5" className="form-label">
        original_price
      </label>
      <input
        ref={originalelement}
        type="text"
        id="inputPassword5"
        className="form-control"
        aria-describedby="passwordHelpBlock"
      ></input>
      <label htmlFor="inputPassword5" className="form-label">
        "current_price"
      </label>
      <input
        ref={currentelement}
        type="text"
        id="inputPassword5"
        className="form-control"
        aria-describedby="passwordHelpBlock"
      ></input>
      <label htmlFor="inputPassword5" className="form-label">
        discount_percentage
      </label>
      <input
        ref={discountelement}
        type="text"
        id="inputPassword5"
        className="form-control"
        aria-describedby="passwordHelpBlock"
      ></input>
      <label htmlFor="inputPassword5" className="form-label">
        return_period
      </label>
      <input
        ref={returnelement}
        type="text"
        id="inputPassword5"
        className="form-control"
        aria-describedby="passwordHelpBlock"
      ></input>
      <label htmlFor="inputPassword5" className="form-label">
        delivery_date
      </label>
      <input
        ref={deliveryelement}
        type="date"
        id="inputPassword5"
        className="form-control"
        aria-describedby="passwordHelpBlock"
      ></input>
      <label htmlFor="inputPassword5" className="form-label">
        rating stars
      </label>
      <input
        ref={starelement}
        type="text"
        id="inputPassword5"
        className="form-control"
        aria-describedby="passwordHelpBlock"
      ></input>
      <label htmlFor="inputPassword5" className="form-label">
        rating count
      </label>
      <input
        ref={countelement}
        type="text"
        id="inputPassword5"
        className="form-control"
        aria-describedby="passwordHelpBlock"
      ></input>
      <button type="button" className="btn btn-primary" onClick={handleclick}>
        Submit
      </button>
    </div>
  );
}

export default Addnewitem;
