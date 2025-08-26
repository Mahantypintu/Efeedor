app.controller('TicketCtrlUser', function ($rootScope, $scope, $http, $location, $window) {
    $window.setTimeout(function () {
        $(window).scrollTop(0);
    }, 0);

    $scope.activeModules = [];
    // Mapping of keys to their respective names
    const moduleMapping = {
        "IP-FEEDBACKS-DASHBOARD": "IP",
        "IP-TICKETS-DASHBOARD": "IP",
        "OP-FEEDBACKS-DASHBOARD": "OP",
        "OP-TICKETS-DASHBOARD": "OP",
        "PC-COMPLAINTS-DASHBOARD": "PCF",
        "COMPLAINTS-DASHBOARD": "PCF",
        "ISR-REQUESTS-DASHBOARD": "ISR",
        "REQUESTS-DASHBOARD": "ISR",
        "INC-INCIDENTS-DASHBOARD": "INCIDENT",
        "INCIDENTS-DASHBOARD": "INCIDENT",
    };
    if (localStorage.getItem("ehandor")) {
        $rootScope.profilen = JSON.parse(localStorage.getItem('ehandor'));
        
        angular.forEach(moduleMapping, (moduleName, key) => {
            if ($rootScope.profilen[key]) {
                $scope.activeModules.push(moduleName);
            }
        });
    }
    console.log($scope.activeModules)




    $scope.feedbackDashboard = function () {
        $rootScope.loader = true;
        console.log($rootScope.baseurl_main);

        // Fetching IP Feedback Count
        $http.post($rootScope.baseurl_main + '/load_feedback_count.php', { 'module': 'IP' })
            .then(function (response) {
                // Assuming response contains 'totalIPFeedback'
                const data = response.data;

                if (data.totalIPFeedback) {
                    // Assign IP Feedback data to scope variables
                    $scope.totalIPFeedback = data.totalIPFeedback;
                    console.log($scope.totalIPFeedback);
                } else {
                    console.error('Error fetching IP feedback count:', data.message || 'No data');
                    $scope.totalIPFeedback = 0;
                }

                // Fetching OP Feedback Count
                $http.post($rootScope.baseurl_main + '/load_feedback_count.php', { 'module': 'OP' })
                    .then(function (response) {
                        // Assuming response contains 'totalOPFeedback'
                        const data = response.data;

                        if (data.totalOPFeedback) {
                            // Assign OP Feedback data to scope variables
                            $scope.totalOPFeedback = data.totalOPFeedback;
                        } else {
                            // Handle any errors or missing data
                            console.error('Error fetching OP feedback count:', data.message || 'No data');
                            $scope.totalOPFeedback = 0; // Default value in case of error
                        }

                        $rootScope.loader = false; // Stop the loader once the data is retrieved
                    })
                    .catch(function (error) {
                        console.error('Error fetching OP feedback count:', error);
                        $rootScope.loader = false; // Stop the loader in case of error
                    });
            })
            .catch(function (error) {
                console.error('Error fetching IP feedback count:', error);
                $rootScope.loader = false; // Stop the loader in case of error
            });
    };

    $scope.userActivity = {};

    $scope.userActivityDashboard = function () {
        $rootScope.loader = true;

        // Retrieve dates from localStorage
        const fromDate = localStorage.getItem('fromDate');
        const toDate = localStorage.getItem('toDate');

        // Build the API URL with or without date range parameters
        let apiUrl = $rootScope.baseurl_main_live + 'view/user_activity_api/' + $rootScope.profilen.userid;

        if (fromDate && toDate) {
            $scope.fromDate = fromDate;
            $scope.toDate = toDate;
            apiUrl += `?tdate=${encodeURIComponent(fromDate)}&fdate=${encodeURIComponent(toDate)}`;
        }

        // Fetching IP Feedback Count
        $http.get(apiUrl)
            .then(function (response) {
                $rootScope.loader = false; // Stop the loader after receiving the response
                const data = response.data;

                if (data && data.ip_feedback_count !== undefined) {
                    // Assign IP Feedback data to scope variables
                    $scope.userActivity = data;
                } else {
                    console.error('Error fetching IP feedback count:', data.message || 'Unexpected response structure');
                    $scope.userActivity = {};
                }
            })
            .catch(function (error) {
                console.error('Error fetching IP feedback count:', error);
                $rootScope.loader = false; // Stop the loader in case of error
                $scope.userActivity = {};  // Clear user activity in case of failure
            });
    };

    $scope.op_report_page = function (page, type) {
        $rootScope.pageType = type;  // Store the page type in $rootScope
        $location.path(page);        // Navigate to the specified page
    };
    $scope.ticketsData = [];
    $scope.opFeedbackData = function () {
        $rootScope.loader = true;

        // Retrieve dates from localStorage
        const fromDate = localStorage.getItem('fromDate');
        const toDate = localStorage.getItem('toDate');

        // Build the API URL with or without date range parameters
        let apiUrl = $rootScope.baseurl_main_live + 'view/user_activity_opf/' + $rootScope.pageType + '/' + $rootScope.profilen.userid;

        if (fromDate && toDate) {
            apiUrl += `?fdate=${encodeURIComponent(fromDate)}&tdate=${encodeURIComponent(toDate)}`;
        }

        // Fetching IP Feedback Count
        $http.get(apiUrl)
            .then(function (response) {
                $rootScope.loader = false; // Stop the loader after receiving the response
                const data = response.data;

                if (data) {
                    // Assign IP Feedback data to scope variables
                    $scope.ticketsData = data;
                } else {
                    console.error('Error fetching IP feedback count:', data.message || 'Unexpected response structure');
                    $scope.userActivity = {};
                }
            })
            .catch(function (error) {
                console.error('Error fetching IP feedback count:', error);
                $rootScope.loader = false; // Stop the loader in case of error
                $scope.userActivity = {};  // Clear user activity in case of failure
            });
    };

    $scope.ip_report_page = function (page, type) {
        $rootScope.pageType = type;  // Store the page type in $rootScope
        $location.path(page);        // Navigate to the specified page
    };

    $scope.ticketsData = [];
    $scope.ipFeedbackData = function () {
        $rootScope.loader = true;

        // Retrieve dates from localStorage
        const fromDate = localStorage.getItem('fromDate');
        const toDate = localStorage.getItem('toDate');

        // Build the API URL with or without date range parameters
        let apiUrl = $rootScope.baseurl_main_live + 'view/user_activity_ipd/' + $rootScope.pageType + '/' + $rootScope.profilen.userid;

        if (fromDate && toDate) {
            apiUrl += `?fdate=${encodeURIComponent(fromDate)}&tdate=${encodeURIComponent(toDate)}`;
        }

        // Fetching IP Feedback Count
        $http.get(apiUrl)
            .then(function (response) {
                $rootScope.loader = false; // Stop the loader after receiving the response
                const data = response.data;

                if (data) {
                    // Assign IP Feedback data to scope variables
                    $scope.ticketsData = data;
                } else {
                    console.error('Error fetching IP feedback count:', data.message || 'Unexpected response structure');
                    $scope.userActivity = {};
                }
            })
            .catch(function (error) {
                console.error('Error fetching IP feedback count:', error);
                $rootScope.loader = false; // Stop the loader in case of error
                $scope.userActivity = {};  // Clear user activity in case of failure
            });
    };

    $scope.incident_activity = function (page, type) {
        $rootScope.pageType = type;  // Store the page type in $rootScope
        $location.path(page);        // Navigate to the specified page
    };
    $scope.ticketsData = [];
    $scope.incidentFeedbackData = function () {
        $rootScope.loader = true;

        // Retrieve dates from localStorage
        const fromDate = localStorage.getItem('fromDate');
        const toDate = localStorage.getItem('toDate');

        // Build the API URL with or without date range parameters
        let apiUrl = $rootScope.baseurl_main_live + 'view/user_activity_incident/' + $rootScope.pageType + '/' + $rootScope.profilen.userid;

        if (fromDate && toDate) {
            apiUrl += `?tdate=${encodeURIComponent(fromDate)}&fdate=${encodeURIComponent(toDate)}`;
        }

        // Fetching IP Feedback Count
        $http.get(apiUrl)
            .then(function (response) {
                $rootScope.loader = false; // Stop the loader after receiving the response
                const data = response.data;

                if (data) {
                    // Assign IP Feedback data to scope variables
                    $scope.ticketsData = data;
                } else {
                    console.error('Error fetching IP feedback count:', data.message || 'Unexpected response structure');
                    $scope.userActivity = {};
                }
            })
            .catch(function (error) {
                console.error('Error fetching IP feedback count:', error);
                $rootScope.loader = false; // Stop the loader in case of error
                $scope.userActivity = {};  // Clear user activity in case of failure
            });
    };

    $scope.isr_activity = function (page, type) {
        $rootScope.pageType = type;  // Store the page type in $rootScope
        $location.path(page);        // Navigate to the specified page
    };
    $scope.ticketsData = [];
    $scope.isrFeedbackData = function () {
        $rootScope.loader = true;

        // Retrieve dates from localStorage
        const fromDate = localStorage.getItem('fromDate');
        const toDate = localStorage.getItem('toDate');

        // Build the API URL with or without date range parameters
        let apiUrl = $rootScope.baseurl_main_live + 'view/user_activity_isr/' + $rootScope.pageType + '/' + $rootScope.profilen.userid;

        if (fromDate && toDate) {
            apiUrl += `?tdate=${encodeURIComponent(fromDate)}&fdate=${encodeURIComponent(toDate)}`;
        }

        // Fetching IP Feedback Count
        $http.get(apiUrl)
            .then(function (response) {
                $rootScope.loader = false; // Stop the loader after receiving the response
                const data = response.data;

                if (data) {
                    // Assign IP Feedback data to scope variables
                    $scope.ticketsData = data;
                } else {
                    console.error('Error fetching IP feedback count:', data.message || 'Unexpected response structure');
                    $scope.userActivity = {};
                }
            })
            .catch(function (error) {
                console.error('Error fetching IP feedback count:', error);
                $rootScope.loader = false; // Stop the loader in case of error
                $scope.userActivity = {};  // Clear user activity in case of failure
            });
    };


    $scope.getAllFeedbacks = function (section) {
        $rootScope.loader = true; // Start loader before sending the request
        console.log('Fetching all feedback for section:', section); // Log section being fetched

        // Make HTTP POST request to fetch all feedback for the selected section (IP or OP)
        $http.post($rootScope.baseurl_main + '/allFeedbacks.php', { 'module': 'Feedback', 'section': section })
            .then(function (response) {
                // Check if the response contains expected data
                if (response && response.data) {
                    console.log('Response received:', response.data);

                    const data = response.data;
                    console.log('All Feedback:', data.feedback);  // Log the feedback data

                    // Assign the retrieved feedback to the corresponding scope variable based on section
                    if (data.feedback) {
                        if (section === 'IP') {
                            $scope.allFeedbacks = data.feedback; // For IP
                        } else if (section === 'OP') {
                            $scope.allOPFeedbacks = data.feedback; // For OP
                        }
                    } else {
                        console.warn('No feedback found in response.');
                        $scope.allFeedbacks = [];
                        $scope.allOPFeedbacks = [];
                    }
                } else {
                    console.warn('Unexpected response format:', response);
                    $scope.allFeedbacks = [];
                    $scope.allOPFeedbacks = [];
                }
            })
            .catch(function (error) {
                // Handle error cases
                console.error('Error fetching all feedback data:', error);
                $scope.allFeedbacks = [];
                $scope.allOPFeedbacks = []; // Clear both lists if there's an error
            })
            .finally(function () {
                // Stop the loader in both success and failure scenarios
                $rootScope.loader = false;
            });
    };



    $scope.pcf_report_page = function (page, type) {
        $rootScope.pageType = type;  // Store the page type in $rootScope
        $location.path(page);        // Navigate to the specified page
    };

    $scope.ticketsData = [];
    $scope.pcfFeedbackData = function () {
        $rootScope.loader = true;

        // Retrieve dates from localStorage
        const fromDate = localStorage.getItem('fromDate');
        const toDate = localStorage.getItem('toDate');

        // Build the API URL with or without date range parameters
        let apiUrl = $rootScope.baseurl_main_live + 'view/user_activity_pcf/' + $rootScope.pageType + '/' + $rootScope.profilen.userid;

        if (fromDate && toDate) {
            apiUrl += `?fdate=${encodeURIComponent(fromDate)}&tdate=${encodeURIComponent(toDate)}`;
        }

        // Fetching IP Feedback Count
        $http.get(apiUrl)
            .then(function (response) {
                $rootScope.loader = false; // Stop the loader after receiving the response
                const data = response.data;

                if (data) {
                    // Assign IP Feedback data to scope variables
                    $scope.ticketsData = data;
                } else {
                    console.error('Error fetching IP feedback count:', data.message || 'Unexpected response structure');
                    $scope.userActivity = {};
                }
            })
            .catch(function (error) {
                console.error('Error fetching IP feedback count:', error);
                $rootScope.loader = false; // Stop the loader in case of error
                $scope.userActivity = {};  // Clear user activity in case of failure
            });
    };


    // Dropdown state
    $scope.isDropdownOpen = false;
    $scope.isModalOpen = false;
    $scope.selectedPeriod = localStorage.getItem('selectedPeriod');

    // Toggle dropdown visibility
    $scope.toggleDropdown = function () {
        $scope.isDropdownOpen = !$scope.isDropdownOpen;
    };

    $scope.gobackHome = function () {
        $location.path('/profile');
    }
    $scope.gobackUserActivity = function () {
        $location.path('/user_activity');
    }
    // Format date helper
    function formatDate(date) {
        const d = new Date(date);
        const day = String(d.getDate()).padStart(2, '0');
        const month = String(d.getMonth() + 1).padStart(2, '0');
        const year = d.getFullYear();
        return `${day}-${month}-${year}`;
    }

    // Get date range for predefined periods
    function getDateRange(period) {
        const currentDate = new Date();
        let fromDate, toDate;

        switch (period) {
            case 'Today':
                fromDate = toDate = formatDate(currentDate);
                break;
            case 'Previous Day':
                currentDate.setDate(currentDate.getDate() - 1);
                fromDate = toDate = formatDate(currentDate);
                break;
            case 'Last 24 Hours':
                fromDate = formatDate(new Date(currentDate.getTime() - 24 * 60 * 60 * 1000));
                toDate = formatDate(currentDate);
                break;
            case 'Last 7 Days':
                fromDate = formatDate(new Date(currentDate.getTime() - 6 * 24 * 60 * 60 * 1000));
                toDate = formatDate(currentDate);
                break;
            case 'Last 30 Days':
                fromDate = formatDate(new Date(currentDate.getTime() - 29 * 24 * 60 * 60 * 1000));
                toDate = formatDate(currentDate);
                break;
            case 'Last 90 Days':
                fromDate = formatDate(new Date(currentDate.getTime() - 89 * 24 * 60 * 60 * 1000));
                toDate = formatDate(currentDate);
                break;
            case 'Current Month':
                fromDate = formatDate(new Date(currentDate.getFullYear(), currentDate.getMonth(), 1));
                toDate = formatDate(currentDate);
                break;
            case 'Previous Month':
                const previousMonth = new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1);
                fromDate = formatDate(previousMonth);
                toDate = formatDate(new Date(previousMonth.getFullYear(), previousMonth.getMonth() + 1, 0));
                break;
            case 'Last 365 Days':
                fromDate = formatDate(new Date(currentDate.getTime() - 365 * 24 * 60 * 60 * 1000));
                toDate = formatDate(currentDate);
                break;
            default:
                fromDate = toDate = null;
        }

        return { fromDate, toDate };
    }

    // Handle period selection
    $scope.selectPeriod = function (period) {
        if (period === 'Custom Date') {
            $scope.isModalOpen = true;
            $scope.isDropdownOpen = false;
        } else {
            const { fromDate, toDate } = getDateRange(period);
            $scope.selectedPeriod = period;
            localStorage.setItem('fromDate', fromDate);
            localStorage.setItem('toDate', toDate);
            localStorage.setItem('selectedPeriod', period);
            $scope.isDropdownOpen = false;
            console.log(`From Date: ${fromDate}, To Date: ${toDate}`);
            $scope.userActivityDashboard();
        }
    };

    // Apply custom date range
    $scope.applyCustomDate = function () {
        if ($scope.customStartDate && $scope.customEndDate) {
            $scope.selectedPeriod = `${formatDate($scope.customStartDate)} to ${formatDate($scope.customEndDate)}`;
            localStorage.setItem('fromDate', formatDate($scope.customStartDate));
            localStorage.setItem('toDate', formatDate($scope.customEndDate));
            localStorage.setItem('selectedPeriod', $scope.selectedPeriod);
            $scope.isModalOpen = false;
            $scope.userActivityDashboard();
        } else {
            alert('Please select both start and end dates.');
        }
    };

    // Close modal
    $scope.closeModal = function () {
        $scope.isModalOpen = false;
    };

    // Close dropdown when clicking outside
    document.addEventListener('click', function (event) {
        if (!event.target.closest('.dropdown-container')) {
            $scope.$apply(() => {
                $scope.isDropdownOpen = false;
            });
        }
    });




});
