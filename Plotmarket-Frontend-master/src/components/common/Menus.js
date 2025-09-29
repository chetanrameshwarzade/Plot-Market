import React from "react";
import { Link } from "react-router-dom";
import { ListGroup } from "reactstrap";

const Menus=()=>{
    return (
        <ListGroup>
        <Link className="list-group-item list-group-item-action" to="/add-plot-location">
          Add Plots
        </Link>
        <Link className="list-group-item list-group-item-action" to="/plot-type">
          Plot-type
        </Link>
        <Link className="list-group-item list-group-item-action" to="/sub-type">
          SubType
        </Link>
         <Link className="list-group-item list-group-item-action" to="/user-plots">
          MyPlots
        </Link>
        <Link className="list-group-item list-group-item-action" to="/liked-plots">
          Wishlist
        </Link>
        <Link className="list-group-item list-group-item-action" to="/bookmarked-plots">
          BookmarkedPlots
        </Link>
        <Link className="list-group-item list-group-item-action" to="/compare">
          Compare
        </Link>
         <Link className="list-group-item list-group-item-action" to="/admin-dashboard">
          AdmineDashBoard
        </Link>
      </ListGroup>
    )
}
export default Menus;