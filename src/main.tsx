import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import Exercises01 from "./component/Exercises01";
import Exercises02 from "./component/Exercises02";
import Exercises03 from "./component/Exercises03";
import Parent_Comp from "./component/Parent_Comp";
import Praent_Product from "./component/Praent_Product";
import ListPost from "./component/ListPost";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    {/* Bài01 */}
    <Exercises01></Exercises01>
    {/* Bài02 */}
    <Exercises02></Exercises02>
    {/* Bài03 */}
    <Exercises03></Exercises03>
    {/* Bài04 */}
    <Parent_Comp></Parent_Comp>
    {/* Bài05 */}
    <Praent_Product></Praent_Product>
    {/* Bài06 */}
    <ListPost></ListPost>
    {/* Bài07 */}
  </StrictMode>
);
