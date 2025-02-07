app.controller('TicketCtrl', function ($rootScope, $scope, $http, $location, $window) {
    $window.setTimeout(function () {
        $(window).scrollTop(0);
    }, 0);
    $scope.activeModules = [];
    // Mapping of keys to their respective names
    const moduleMapping = {
        "IP-TICKETS-DASHBOARD": "IP",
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
        const response = $rootScope.profilen;
        angular.forEach(moduleMapping, (moduleName, key) => {
            if (response[key]) {
                $scope.activeModules.push(moduleName);
            }
        });
    }
    console.log($scope.activeModules)

    $scope.gobackHome = function () {
        $location.path('/ticket_list_ip');
    }

    $scope.gobackDashboard = function () {
        $location.path('/ticket_dashboard');
    }

    $scope.gobackProfile = function () {
        $location.path('/profile');
    }


    if (localStorage.getItem('selectedDepartment')) {
        $scope.selectedDepartment = localStorage.getItem('selectedDepartment');  // Retrieve and set the value
        $rootScope.TicketDepartment = $scope.selectedDepartment;
    } else {
        $scope.selectedDepartment = $scope.activeModules[0];
    }

    $scope.change_department = function (department) {
        $rootScope.TicketDepartment = department;
        localStorage.setItem('selectedDepartment', department);
        $scope.ticketDashboard();
        // Add your logic here based on the selected department
    };

    $scope.ticketDashboard = function () {
        $rootScope.loader = true;

        const fromDate = localStorage.getItem('fromDate');
        const toDate = localStorage.getItem('toDate');
        let apiUrl = $rootScope.baseurl_main + '/ticketDashboard.php?' + $rootScope.profilen.userid;

        if (fromDate && toDate) {
            $scope.fromDate = fromDate;
            $scope.toDate = toDate;
            apiUrl += `&fdate=${encodeURIComponent(fromDate)}&tdate=${encodeURIComponent(toDate)}`;
        }
        $http.post(apiUrl, { 'module': $rootScope.TicketDepartment, 'uid': $rootScope.profilen.userid, fromDate, toDate })
            .then(function (response) {
                // Assuming response contains an object with the keys: totalTicket, openTicket, closedTicket
                const data = response.data;

                // Assign the response data to the scope variables
                $scope.totalTicket = data.totalTicket;
                $scope.openTicket = data.openTicket;
                $scope.closedTicket = data.closedTicket;

                $rootScope.loader = false; // Stop the loader once the data is retrieved
            })
            .catch(function (error) {
                console.error('Error fetching ticket data:', error);
                $rootScope.loader = false; // Stop the loader in case of error
            });
    }



    $scope.getAllTickets = function (section) {
        $rootScope.loader = true; // Start loader before sending the request
        console.log('Fetching tickets for section:', section); // Replaced alert with console log
        $scope.ticketType = localStorage.getItem('ticketType');
        $rootScope.SectionStatus = localStorage.getItem('ticketType');
        const fromDate = localStorage.getItem('fromDate');
        const toDate = localStorage.getItem('toDate');
        // Make HTTP POST request to fetch tickets
        let apiUrl = $rootScope.baseurl_main + '/allTickets.php?' + $rootScope.profilen.userid;

        if (fromDate && toDate) {
            apiUrl += `&fdate=${encodeURIComponent(fromDate)}&tdate=${encodeURIComponent(toDate)}`;
        }
        $http.post(apiUrl, { 'module': $rootScope.TicketDepartment, 'section': section, 'status': $scope.ticketType, 'uid': $rootScope.profilen.userid })
            .then(function (response) {
                // Check if the response contains expected data
                if (response && response.data) {
                    console.log('Response received:', response.data);

                    const data = response.data;
                    console.log('Tickets', data.tickets)
                    // Assign the retrieved tickets to $scope.allTickets if present
                    if (data.tickets) {
                        $scope.allTickets = data.tickets;
                    } else {
                        console.warn('No tickets found in response.');
                        $scope.allTickets = [];
                    }
                } else {
                    console.warn('Unexpected response format:', response);
                    $scope.allTickets = [];
                }
            })
            .catch(function (error) {
                // Handle error cases
                console.error('Error fetching all tickets data:', error);
                $scope.allTickets = []; // Clear the tickets list if there's an error
            })
            .finally(function () {
                // Stop the loader in both success and failure scenarios
                $rootScope.loader = false;
            });
    };


    $scope.ticketDetail = function (ticketId) {
        localStorage.setItem('ticketId', ticketId);

    }

    $scope.setTicketType = function (ticketType) {
        localStorage.setItem('ticketType', ticketType);

    }



    // Function to fetch the details of a ticket based on ticketId
    $scope.getTicketDetail = function () {
        $rootScope.loader = true; // Start loader
        const ticketId = localStorage.getItem('ticketId');
        $rootScope.SectionStatus = 'OPEN';
        $http.post($rootScope.baseurl_main + '/ticketDetail.php', { 'module': $rootScope.TicketDepartment, ticketId: ticketId })
            .then(function (response) {
                const data = response.data;
                $scope.ticketDetail = data.ticketDetail; // Assuming 'ticketDetail' contains the detailed info
                if ($scope.ticketDetail.status == 'Closed') {
                    $rootScope.SectionStatus = 'CLOSED';
                }
                if ($scope.ticketDetail.status == 'Addressed') {
                    $rootScope.SectionStatus = 'ADDRESSED';
                }

                if ($scope.ticketDetail.status == 'Described') {
                    $rootScope.SectionStatus = 'DESCRIBED';
                }

                if ($scope.ticketDetail.status === 'Reopen') {
                    $scope.SectionStatus = 'REOPEN';
                }

                if ($scope.ticketDetail.status === 'Verified') {
                    $scope.SectionStatus = 'VERIFIED';
                }

                if ($scope.ticketDetail.status === 'Assigned') {
                    $scope.SectionStatus = 'ASSIGNED';
                }

                if ($scope.ticketDetail.status === 'Transfered') {
                    $scope.SectionStatus = 'TRANSFERED';
                }

                if ($scope.ticketDetail.status === 'Re-assigned') {
                    $scope.SectionStatus = 'REASSIGNED';
                }





                // Extract concern from the datasetGroup (handling dynamic keys)
                if ($scope.ticketDetail.datasetGroup && $scope.ticketDetail.datasetGroup.comment) {
                    // Loop through the keys in comment object and extract values dynamically
                    var commentValues = [];
                    for (var key in $scope.ticketDetail.datasetGroup.comment) {
                        if ($scope.ticketDetail.datasetGroup.comment.hasOwnProperty(key)) {
                            commentValues.push($scope.ticketDetail.datasetGroup.comment[key]);
                        }
                    }
                    // Join the extracted values into a single string for display
                    $scope.concern = commentValues.join(', ');
                } else {
                    $scope.concern = 'No specific concern provided';
                }
                $rootScope.loader = false; // Stop loader after data is fetched
            })
            .catch(function (error) {
                console.error('Error fetching ticket details:', error);
                $rootScope.loader = false;
            });
    };


    $scope.form = {
        addressDetails: '',
        rca: '',
        capa: '',
        comment: '',
        resNote: '',
        picture: '',
        reopenDetails: '',

        verifyDetails: '',
        describeDetails: '',

        departmentTransfer: '',
        transferComments: ''
    };

    $scope.submissionCompleted = false;

    $scope.fileChanged = function (element) {
        var file = element.files[0];

        if (file) {
            // Maximum file size: 10MB
            var maxSize = 10 * 1024 * 1024;
            if (file.size > maxSize) {
                alert("File size exceeds 10MB limit.");
                return;
            }

            // Allowed file extensions
            var validExtensions = ['.jpg', '.jpeg', '.png', '.gif', '.doc', '.docx', '.xls', '.xlsx', '.pdf'];
            var fileName = file.name.toLowerCase();

            if (!validExtensions.some(ext => fileName.endsWith(ext))) {
                alert("Invalid file type. Please upload an image, DOC, DOCX, XLS, XLSX, or PDF file.");
                return;
            }

            // Read file and store base64 data
            var reader = new FileReader();
            reader.onload = function (e) {
                $scope.$apply(function () {
                    $scope.form.pictureName = file.name;
                    $scope.form.pictureData = e.target.result.split(',')[1]; // Store only base64 data
                });
            };
            reader.readAsDataURL(file);
        } else {
            // No file selected, remove picture fields
            $scope.$apply(function () {
                $scope.form.pictureName = null;
                $scope.form.pictureData = null;
            });
        }
    };



    // Address, close and describe(incident) code
    $scope.submitForm = function () {

        const payload = {
            ticketId: $scope.ticketDetail.ticketId,
            status: $scope.ticketDetail.status,
            addressDetails: $scope.form.addressDetails,
            describeDetails: $scope.form.describeDetails,
            rca: $scope.form.rca,
            capa: $scope.form.capa,
            resNote: $scope.form.resNote,
            comment: $scope.form.comment,
            module: $rootScope.TicketDepartment,
            name: $rootScope.profilen.data.name
        };

        if ($scope.form.pictureName && $scope.form.pictureData) {
            payload.picture = {
                filename: $scope.form.pictureName,
                filedata: $scope.form.pictureData
            };
        }

        // Send the data to your server
        $http.post($rootScope.baseurl_main + '/save-ticket-details.php', payload)
            .then(function (response) {
                // Handle the success response
                $scope.submissionCompleted = true; // Mark submission as complete
                if ($scope.ticketDetail.status == 'Closed') {
                    $rootScope.SectionStatus = 'CLOSED';
                }
                if ($scope.ticketDetail.status == 'Addressed') {
                    $rootScope.SectionStatus = 'ADDRESSED';
                }
                if ($scope.ticketDetail.status == 'Described') {
                    $rootScope.SectionStatus = 'DESCRIBED';
                }
                $scope.form.rca = '';
                $scope.form.capa = '';
                $scope.form.resNote = '';

                $location.path("/ticket_list_ip");
            })
            .catch(function (error) {
                // Handle error
                console.error('Error submitting form:', error);
                alert('There was an error submitting the form.');
            });
    };



    //reopen and verify code
    $scope.submitReopen = function () {
        const payload = {
            ticketId: $scope.ticketDetail.ticketId,
            status: $scope.ticketDetail.status,
            reopenDetails: $scope.form.reopenDetails,
            verifyDetails: $scope.form.verifyDetails,
            module: $rootScope.TicketDepartment,
            name: $rootScope.profilen.data.name
        };

        $http.post($rootScope.baseurl_main + '/save-ticket-details.php', payload)
            .then(function (response) {
                //$scope.submissionCompleted = false;
                if ($scope.ticketDetail.status === 'Reopen') {
                    $scope.SectionStatus = 'REOPEN';
                }
                if ($scope.ticketDetail.status === 'Verified') {
                    $scope.SectionStatus = 'VERIFIED';
                }
                $scope.form.reopenDetails = '';
                $scope.form.verifyDetails = '';
                $location.path("/ticket_list_ip");
            })
            .catch(function (error) {
                console.error('Error reopening ticket:', error);
                alert('There was an error reopening the ticket.');
            });
    };


    //transfer code
    $scope.submitTransfer = function () {
        const payload = {
            ticketId: $scope.ticketDetail.ticketId,
            status: $scope.ticketDetail.status,
            departmentTransfer: $scope.form.departmentTransfer,
            sourceDepartmentTransfer: $scope.ticketDetail.departmentid,
            transferComments: $scope.form.transferComments,
            module: $rootScope.TicketDepartment,
            name: $rootScope.profilen.data.name
        };

        $http.post($rootScope.baseurl_main + '/save-ticket-details.php', payload)
            .then(function (response) {
                //$scope.submissionCompleted = false;
                if ($scope.ticketDetail.status === 'Transfered') {
                    $scope.SectionStatus = 'TRANSFERED';
                }
                $scope.form.departmentTransfer = '';
                $scope.form.transferComments = '';
                $location.path("/ticket_list_ip");
            })
            .catch(function (error) {
                console.error('Error reopening ticket:', error);
                alert('There was an error reopening the ticket.');
            });
    };


    $scope.submitAssign = function () {
        const payload = {
            ticketId: $scope.ticketDetail.ticketId,
            status: $scope.ticketDetail.status,
            assignTo: $scope.form.AssignUser,
            assignDetails: $scope.form.assignDetails,
            module: $rootScope.TicketDepartment,
            name: $rootScope.profilen.data.name

        };

        $http.post($rootScope.baseurl_main + '/save-ticket-details.php', payload)
            .then(function (response) {
                //$scope.submissionCompleted = false;
                if ($scope.ticketDetail.status === 'Assigned') {
                    $scope.SectionStatus = 'ASSIGNED';
                }
                $scope.form.departmentTransfer = '';
                $scope.form.transferComments = '';
                $location.path("/ticket_list_ip");
            })
            .catch(function (error) {
                console.error('Error reopening ticket:', error);
                alert('There was an error reopening the ticket.');
            });
    };
    $scope.submitReAssign = function () {
        const payload = {
            ticketId: $scope.ticketDetail.ticketId,
            status: $scope.ticketDetail.status,
            reAssignTo: $scope.form.AssignUser,
            assignDetails: $scope.form.assignDetails,
            module: $rootScope.TicketDepartment,
            name: $rootScope.profilen.data.name

        };

        $http.post($rootScope.baseurl_main + '/save-ticket-details.php', payload)
            .then(function (response) {
                //$scope.submissionCompleted = false;
                if ($scope.ticketDetail.status === 'Re-assigned') {
                    $scope.SectionStatus = 'REASSIGNED';
                }
                $scope.form.departmentTransfer = '';
                $scope.form.transferComments = '';
                $location.path("/ticket_list_ip");
            })
            .catch(function (error) {
                console.error('Error reopening ticket:', error);
                alert('There was an error reopening the ticket.');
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

    $scope.selectedPeriod = localStorage.getItem('selectedPeriod') || 'Last 30 Days';
    $scope.isDropdownOpen = false;

    $scope.loadDataForPeriod = function (period) {
        console.log("Loading data for:", period);
    };

    $scope.loadDataForPeriod($scope.selectedPeriod);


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
            $scope.loadDataForPeriod(period);
            $scope.isDropdownOpen = false;
            console.log(`From Date: ${fromDate}, To Date: ${toDate}`);
            $scope.ticketDashboard();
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


    $scope.setupapplication = function () {
        $scope.moduleCategories = {};

        // Define the API endpoints
        const endpoints = [
            { url: '/ward.php', key: 'IP' },
            { url: '/department.php', key: 'OP' },
            { url: '/ward2.php', key: 'PCF' },
            { url: '/esr_wards.php', key: 'ISR' },
            { url: '/incident_wards.php', key: 'INCIDENT' }
        ];

        // Create an array 
        let requests = endpoints.map((endpoint) => {
            const apiUrl = $rootScope.baseurl_main + endpoint.url;
            return fetchModuleData(apiUrl, endpoint.key);
        });

        Promise.all(requests).then(() => {
            console.log('All modules loaded:', $scope.moduleCategories);
        });

        // Function to fetch data
        function fetchModuleData(apiUrl, moduleKey) {
            return $http.get(apiUrl).then(
                function (response) {

                    // Store the question_set in the moduleCategories object
                    $scope.moduleCategories[moduleKey] = response.data.question_set || [];
                    $scope.moduleCategories[moduleKey]['user'] = response.data.user || [];
                    console.log(`Categories for ${moduleKey}:`, response.data);
                    console.log(response.data.user);
                },
                function (error) {
                    console.error(`Error loading data from ${apiUrl}:`, error);
                }
            );
        }
    };

    $scope.setupapplication();



});
