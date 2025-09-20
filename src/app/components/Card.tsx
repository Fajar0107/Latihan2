type CardProps = {
  title: string
  description: string
}

export default function Card({ title, description }: CardProps) {
  return (
    <div
      style={{
        border: "1px solid #ddd",
        margin: "10px",
        padding: "10px",
        borderRadius: "8px"
      }}
    >
      <h2>{title}</h2>
      <p>{description}</p>
    </div>
  )
}
