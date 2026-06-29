import { Products } from "../../Types/server"

type Prodoucts = Products

function Prodoucts({ title, price, description, image, category }: Prodoucts) {
    return (
        <div className=" flex-row shadow border rounded pb-4 m-2">
            <img className="rounded-t h-80 " src={image} alt="" />
            <div className="flex justify-between p-4 mt-2 font-bold">
                <h3 className="line-clamp-1">{title} </h3>

                <p>{category}</p>
            </div>
            <div className="p-4 mt-1">
                <p className="line-clamp-3 text-right"> {description} </p>
                <span>{price}$</span>
            </div>
        </div>
    )
}

export default Prodoucts

