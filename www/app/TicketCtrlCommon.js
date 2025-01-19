app.controller('TicketCtrl', function ($rootScope, $scope, $http, $location, $window) {
    $window.setTimeout(function () {
        $(window).scrollTop(0);
    }, 0);

    if (localStorage.getItem("ehandor")) {
        $rootScope.profilen = JSON.parse(localStorage.getItem('ehandor'));
    }

    $scope.gobackHome = function () {
        $location.path('/ticket_list_ip');
    }

    $scope.gobackDashboard = function () {
        $location.path('/ticket_dashboard');
    }

    $scope.gobackProfile = function () {
        $location.path('/profile');
    }


    $scope.selectedDepartment = "IP";


    $scope.change_department = function (department) {
        $rootScope.TicketDepartment = department;
        $scope.ticketDashboard();
        // Add your logic here based on the selected department
    };

    $scope.ticketDashboard = function () {
        $rootScope.loader = true;

        $http.post($rootScope.baseurl_main + '/ticketDashboard.php', { 'module': $rootScope.TicketDepartment, 'uid': $rootScope.profilen.data.ids })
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
        // Make HTTP POST request to fetch tickets
        $http.post($rootScope.baseurl_main + '/allTickets.php', { 'module': $rootScope.TicketDepartment, 'section': section, 'status': $scope.ticketType, 'uid': $rootScope.profilen.data.ids })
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
        additionalDetails: '',
        capa: '',
        comment: ''
    };
    $scope.submitForm = function () {
        const payload = {
            ticketId: $scope.ticketDetail.ticketId,
            status: $scope.ticketDetail.status,
            additionalDetails: $scope.form.additionalDetails,
            capa: $scope.form.capa,
            comment: $scope.form.comment,
            module: $rootScope.TicketDepartment
        };

        // Send the data to your server
        $http.post($rootScope.baseurl_main + '/save-ticket-details.php', payload)
            .then(function (response) {
                // Handle the success response

                $location.path("/ticket_list_ip");
            })
            .catch(function (error) {
                // Handle error
                console.error('Error submitting form:', error);
                alert('There was an error submitting the form.');
            });
    };





});
