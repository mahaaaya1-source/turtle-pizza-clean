export interface Dish {
    id: string;
    title: string;
    price: number;
    image: string;
  }
  
  export interface CartItem {
    dishId: string;
    count: number;
  }
  