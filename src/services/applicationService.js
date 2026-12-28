const API_URL = "https://naukri-api-g6bp.onrender.com";

// Find an existing application for a particular user and job
export const getUserApplication = async (userId, jobId) => {
  try {
    const response = await fetch(
      `${API_URL}/applications?userId=${encodeURIComponent(userId)}&jobId=${encodeURIComponent(jobId)}`
    );

    if (!response.ok) {
      throw new Error("Failed to check application");
    }

    const applications = await response.json();

    return applications.length > 0 ? applications[0] : null;

  } catch (error) {
    console.error("Error checking application:", error);
    throw error;
  }
};

// Submit a new job application
export const applyForJob = async (applicationData) => {
  try {
    // Prevent duplicate applications
    const existingApplication = await getUserApplication(
      applicationData.userId,
      applicationData.jobId
    );

    if (existingApplication) {
      return {
        alreadyApplied: true,
        application: existingApplication
      };
    }

    const response = await fetch(`${API_URL}/applications`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(applicationData)
    });

    if (!response.ok) {
      throw new Error("Failed to submit application");
    }

    const data = await response.json();

    return {
      alreadyApplied: false,
      application: data
    };

  } catch (error) {
    console.error("Error submitting application:", error);
    throw error;
  }
};
