import React, { useState } from 'react';
import { Heart, Zap, Target, Users, Clock } from 'lucide-react';

const Sessions = () => {
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [showPaymentForm, setShowPaymentForm] = useState(false);

  const sessionTypes = [
    {
      id: 'cardio',
      icon: Heart,
      title: 'Cardio Blast',
      description: 'High-intensity cardiovascular workouts to burn fat and improve endurance',
      duration: '45 mins',
      intensity: 'High',
      features: ['Treadmill Training', 'Cycling', 'HIIT Circuits', 'Fat Burning']
    },
    {
      id: 'strength',
      icon: Zap,
      title: 'Strength Training',
      description: 'Build muscle mass and increase overall strength with progressive overload',
      duration: '60 mins',
      intensity: 'Medium-High',
      features: ['Free Weights', 'Machine Training', 'Compound Movements', 'Muscle Building']
    },
    {
      id: 'functional',
      icon: Target,
      title: 'Functional Fitness',
      description: 'Real-world movement patterns to improve daily life performance',
      duration: '50 mins',
      intensity: 'Medium',
      features: ['Movement Patterns', 'Core Stability', 'Balance Training', 'Flexibility']
    },
    {
      id: 'crossfit',
      icon: Users,
      title: 'CrossFit WODs',
      description: 'Varied high-intensity functional movements in group settings',
      duration: '60 mins',
      intensity: 'Very High',
      features: ['Olympic Lifts', 'Gymnastics', 'Metabolic Conditioning', 'Competition Prep']
    }
  ];

  const membershipPlans = [
    {
      id: 'basic',
      name: 'Basic Membership',
      price: 490,
      period: 'month',
      features: [
        'Access to gym equipment',
        'Locker room access',
        'Basic fitness assessment',
        'Mobile app access'
      ],
      popular: false
    },
    {
      id: 'premium',
      name: 'Premium Membership',
      price: 890,
      period: 'month',
      features: [
        'Everything in Basic',
        '4 personal training sessions',
        'Group fitness classes',
        'Nutrition consultation',
        'Priority booking'
      ],
      popular: true
    },
    {
      id: 'elite',
      name: 'Elite Membership',
      price: 1490,
      period: 'month',
      features: [
        'Everything in Premium',
        'Unlimited personal training',
        'Customized meal plans',
        'Recovery massage sessions',
        'VIP locker access',
        '24/7 gym access'
      ],
      popular: false
    }
  ];

  const handlePlanSelect = (plan) => {
    setSelectedPlan(plan);
    setShowPaymentForm(true);
  };

  const PaymentForm = () => {
    const handleRazorpayPayment = async () => {
      const res = await fetch(`https://gymbackend-d7u7.onrender.com/api/create-order`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ amount: selectedPlan?.price * 100 })
      });

      const data = await res.json();
      const order = data.order;

      const options = {
        key: "rzp_test_YgOKssxve8gmrL", // replace with your Razorpay key
        amount: order.amount,
        currency: "INR",
        name: "Fitness Pro Gym",
        description: selectedPlan?.name,
        order_id: order.id,
        handler: async function (response) {
          const verifyRes = await fetch("http://localhost:5000/api/verify-payment", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(response)
          });

          const result = await verifyRes.json();
          if (result.success) {
            alert("✅ Payment successful & verified!");
            setShowPaymentForm(false);
          } else {
            alert("❌ Payment verification failed.");
          }
        },
        prefill: {
          name: "Your Name",
          email: "your@email.com",
          contact: "9999999999"
        },
        theme: {
          color: "#3399cc"
        }
      };

      const rzp = new window.Razorpay(options);
      rzp.on("payment.failed", function (response) {
        alert("Oops! Something went wrong.\nPayment Failed");
        console.log(response.error);
      });
      rzp.open();
    };

    return (
      <div className="payment-modal">
        <div className="payment-form">
          <div className="payment-header">
            <h3>Complete Your Membership</h3>
            <button className="close-btn" onClick={() => setShowPaymentForm(false)}>✖</button>
          </div>

          <div className="selected-plan-summary">
            <h4>{selectedPlan?.name}</h4>
            <p className="plan-price">Rs.{selectedPlan?.price}/{selectedPlan?.period}</p>
          </div>

          <form className="payment-form-content" onSubmit={(e) => {
            e.preventDefault();
            handleRazorpayPayment();
          }}>
            <div className="form-section">
              <h4>Personal Information</h4>
              <div className="form-row">
                <input type="text" placeholder="Full Name" required />
              </div>
              <input type="email" placeholder="Email Address" required />
            </div>

            <div className="form-section">
              <h4>Payment Method</h4>
              <input type="tel" placeholder="Mobile Number for Payment" required />
              <input type="text" placeholder="Amount" value={`Rs.${selectedPlan?.price}`} readOnly />
            </div>

            <button type="submit" className="payment-submit">Complete Payment</button>
          </form>
        </div>
      </div>
    );
  };

  return (
    <section className="sessions-section">
      <div className="container">
        <div className="section-header">
          <h2>Training Sessions</h2>
          <p>Choose your path to greatness with our specialized training programs</p>
        </div>

        <div className="sessions-grid">
          {sessionTypes.map((session) => (
            <div key={session.id} className="session-card">
              <div className="session-icon">
                <session.icon size={40} />
              </div>
              <h3>{session.title}</h3>
              <p>{session.description}</p>
              <div className="session-details">
                <div className="detail">
                  <Clock size={16} />
                  <span>{session.duration}</span>
                </div>
                <div className="detail">
                  <Target size={16} />
                  <span>{session.intensity}</span>
                </div>
              </div>
              <ul className="session-features">
                {session.features.map((feature, index) => (
                  <li key={index}>{feature}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="membership-section">
          <div className="section-header">
            <h2>Membership Plans</h2>
            <p>Choose the perfect plan to start your fitness journey</p>
          </div>

          <div className="membership-grid">
            {membershipPlans.map((plan) => (
              <div 
                key={plan.id} 
                className={`membership-card ${plan.popular ? 'popular' : ''}`}
              >
                {plan.popular && <div className="popular-badge">Most Popular</div>}
                <h3>{plan.name}</h3>
                <div className="price">
                  <span className="price-amount">Rs.{plan.price}</span>
                  <span className="price-period">/{plan.period}</span>
                </div>
                <ul className="plan-features">
                  {plan.features.map((feature, index) => (
                    <li key={index}>{feature}</li>
                  ))}
                </ul>
                <button 
                  className="select-plan-btn"
                  onClick={() => handlePlanSelect(plan)}
                >
                  Select Plan
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      {showPaymentForm && <PaymentForm />}
    </section>
  );
};

export default Sessions;
