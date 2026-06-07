import "../css/Feature.css";
import time from "../assets/time_icon.svg";
import dep from "../assets/department_icon.svg";
import safe from "../assets/safe_icon.svg";
import FeatureCard from "./FeatureCard";
export default function Feature() {
  return (
    <div className="features-container">
      <FeatureCard
        title={"سلاسة تختصر وقتك"}
        subtitle={"يختصر وقتك ويساندك للحد من المعاملات الورقية"}
        icon={time}
      ></FeatureCard>
      <FeatureCard
        title={"سلاسة تختصر وقتك"}
        subtitle={"يختصر وقتك ويساندك للحد من المعاملات الورقية"}
        icon={time}
      ></FeatureCard>
      <FeatureCard
        title={"سلاسة تختصر وقتك"}
        subtitle={"يختصر وقتك ويساندك للحد من المعاملات الورقية"}
        icon={time}
      ></FeatureCard>
    </div>
  );
}
