export type TrackModel = {
  id: string;
  title: string;
  authorId: string;
  thumbnail: string;
  length: number;
  modulesCount: number;
  description:string;
  numberOfViews:number;
};

export type ModuleModel = {
  id : String;
  title : String;
  length : number;
}

export type AuthorModel = {
  id: string;
  name: string;
  photo: string;
};