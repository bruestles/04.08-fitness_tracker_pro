import { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router"; // Use "react-router-dom" if on v6
import { getActivity, deleteActivity } from "../api/activities";
import { useAuth } from "../auth/AuthContext";

export default function ActivityDetail() {
  const { id } = useParams();
  const { token } = useAuth();
  const navigate = useNavigate();

  const [activity, setActivity] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    const syncActivity = async () => {
      setError(null);
      try {
        const data = await getActivity(id);
        setActivity(data);
      } catch (e) {
        setError(e.message);
      }
    };

    syncActivity();
  }, [id]);

  const tryDelete = async () => {
    setError(null);
    try {
      await deleteActivity(token, activity.id);
      navigate("/activities");
    } catch (e) {
      setError(e.message);
    }
  };

  if (error && !activity) return <p role="alert">{error}</p>;
  if (!activity) return <p>Loading activity...</p>;

  return (
    <article>
      <h1>{activity.name}</h1>
      <p>Created by: {activity.creatorName}</p>
      <p>{activity.description}</p>
      {token && <button onClick={tryDelete}>Delete</button>}
      {error && <p role="alert">{error}</p>}
      <Link to="/activities">Back to all activities</Link>
    </article>
  );
}
