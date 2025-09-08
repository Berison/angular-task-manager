interface Info {
  message: string;
  title: string;
}

export interface Task {
  id: number;
  userId: number;
  info: Info;
  completed: boolean;
}
