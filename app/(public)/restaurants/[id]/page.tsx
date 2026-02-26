export default function RestaurantDetailsPage({
  params,
}: {
  params: { id: string };
}) {
  return <div>Restaurant Details Page for {params.id}</div>;
}
