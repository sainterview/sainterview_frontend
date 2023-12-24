interface HeaderInterface {
  title: string;
}
export default function Header({ title }: HeaderInterface) {
  return <h1 className="text-3xl font-semibold">{title}</h1>;
}
