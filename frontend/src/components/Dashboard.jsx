import FeedbackForm from "./FeedbackForm";
import Insights from "./Insights";

export default function Dashboard() {
  return (
    <div style={{ marginTop: "20px" }}>
      <h2>Dashboard</h2>
      <FeedbackForm />
      <hr style={{ margin: "20px 0" }} />
      <Insights />
    </div>
  );
}
