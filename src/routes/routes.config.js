import Classic from "../pages/Classic/ClassicPage";
import LoadMore from "../pages/LoadMore/LoadMorePage";
import InfiniteScroll from "../pages/InfiniteScroll/InfiniteScrollPage";

export const ROUTES = [
  {
    path: "classic",
    label: "Classic",
    Component: Classic,
    nav: true,
  },
  {
    path: "load-more",
    label: "Load More",
    Component: LoadMore,
    nav: true,
  },
  {
    path: "infinite",
    label: "Infinite Scroll",
    Component: InfiniteScroll,
    nav: true,
  },
];
