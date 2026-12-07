import { CORE_CONCEPTS } from "../../data/coreConcepts";
import "./cards.css";
import ComponentSCard from "./ComponentCard";
import sList from "../../data/shoppingList";
import ShoppingItem from "../ShoppingItem";

export default function CardBox() {
  return (
    <div className="container">
      <div className="row">
        <h5>Carregamento de listas</h5>
        {CORE_CONCEPTS.map((item) => (
          <ComponentSCard className="col-3" {...item} key={item.title} />
        ))}
      </div>

      <h5>Carregamento de Listas</h5>
      <div className="row">
        {sList.map((sItem) => (
          <ShoppingItem {...sItem} key={sItem.id} />
        ))}
      </div>
    </div>
  );
}
//Se quiser utilizar mapping com um objeto, tenho de transformar esse objeto num array
//
