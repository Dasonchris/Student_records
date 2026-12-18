(function () {
    const tbody = document.getElementById('student-roster-tbody');
    const formModal = document.getElementById('student-form-modal');
    const modalTitle = document.getElementById('student-modal-title');
    const studentForm = document.getElementById('student-record-form');
    const drawer = document.getElementById('student-profile-drawer');
    const confirmDialog = document.getElementById('confirm-dialog');

    // Form inputs
    const recordIdInput = document.getElementById('student-record-id');
    const indexInput = document.getElementById('student-index-number');
    const nameInput = document.getElementById('student-full-name');
    const programInput = document.getElementById('student-program');
    const levelInput = document.getElementById('student-level');
    const emailInput = document.getElementById('student-email');
    const phoneInput = document.getElementById('student-phone');
    const statusInput = document.getElementById('student-status');

    // List of students (add more objects here if you want starting data)
    const students = [
        {
            id: '1',
            indexNumber: '0325080059',
            fullName: 'Atsra Joy',
            program: 'BTech Computer Science',
            level: '100',
            email: 'joy.atsra@example.edu.gh',
            phone: '0559501931',
            status: 'Active',
            created: '2026-12-16'
        },
        {
            id: '2',
            indexNumber: '0325080060',
            fullName: 'Kwame Mensah',
            program: 'BTech Computer Science',
            level: '100',
            email: 'kwame.mensah@example.edu.gh',
            phone: '0551192585',
            status: 'Active',
            created: '2026-12-16'
        }
    ];

    // Display all students in the table
    function showStudents() {
        const emptyState = document.getElementById('roster-empty-state');
        tbody.innerHTML = '';

        if (students.length === 0) {
            if (emptyState) emptyState.hidden = false;
            return;
        }

        if (emptyState) emptyState.hidden = true;

        students.forEach((student) => {
            const row = document.createElement('tr');
            const statusClass = 'status-' + student.status.toLowerCase();

            row.innerHTML = `
        <td data-label="Index No.">${student.indexNumber}</td>
        <td data-label="Full Name">
          <button type="button" class="link-btn view-profile-btn" data-action="view" data-student-id="${student.id}">
            ${student.fullName}
          </button>
        </td>
        <td data-label="Program">${student.program}</td>
        <td data-label="Level">${student.level}</td>
        <td data-label="Email">${student.email}</td>
        <td data-label="Status">
          <span class="status-badge ${statusClass}">${student.status}</span>
        </td>
        <td data-label="Actions" class="row-actions">
          <button type="button" class="btn btn-sm btn-view" data-action="view" data-student-id="${student.id}">View</button>
          <button type="button" class="btn btn-sm btn-edit" data-action="edit" data-student-id="${student.id}">Edit</button>
          <button type="button" class="btn btn-sm btn-delete" data-action="delete" data-student-id="${student.id}">Delete</button>
        </td>
      `;

            tbody.appendChild(row);
        });
    }

    // Open modal in "Add" mode
    function openAddModal() {
        studentForm.reset();
        recordIdInput.value = '';
        modalTitle.textContent = 'Add Student';
        modalTitle.dataset.mode = 'add';
        formModal.showModal();
    }

    // Open modal in "Edit" mode with existing student info
    function openEditModal(student) {
        recordIdInput.value = student.id;
        indexInput.value = student.indexNumber;
        nameInput.value = student.fullName;
        programInput.value = student.program;
        levelInput.value = student.level;
        emailInput.value = student.email;
        phoneInput.value = student.phone || '';
        statusInput.value = student.status;

        modalTitle.textContent = 'Edit Student';
        modalTitle.dataset.mode = 'edit';
        formModal.showModal();
    }

    // Open slide-over drawer
    function openDrawer(student) {
        document.getElementById('drawer-student-name').textContent = student.fullName;
        document.getElementById('drawer-student-index').textContent = 'Index: ' + student.indexNumber;
        document.getElementById('drawer-student-program').textContent = student.program;
        document.getElementById('drawer-student-level').textContent = 'Level ' + student.level;
        document.getElementById('drawer-student-email').textContent = student.email;
        document.getElementById('drawer-student-phone').textContent = student.phone || '—';
        document.getElementById('drawer-student-created').textContent = student.created || '—';

        const statusEl = document.getElementById('drawer-student-status');
        statusEl.textContent = student.status;
        statusEl.className = 'status-badge status-' + student.status.toLowerCase();

        document.getElementById('drawer-edit-btn').dataset.studentId = student.id;
        document.getElementById('drawer-delete-btn').dataset.studentId = student.id;

        drawer.setAttribute('aria-hidden', 'false');
    }

    function closeDrawer() {
        drawer.setAttribute('aria-hidden', 'true');
    }

    // Open delete confirmation dialog
    function openConfirmDelete(student) {
        document.getElementById('confirm-dialog-title').textContent = 'Delete Student Record';
        document.getElementById('confirm-dialog-message').textContent =
            'Are you sure you want to remove ' + student.fullName + '?';
        document.getElementById('confirm-action-btn').dataset.targetId = student.id;
        confirmDialog.showModal();
    }

    // Add Student button click
    document.getElementById('add-student-btn')?.addEventListener('click', openAddModal);

    // Save button inside Add/Edit modal
    studentForm?.addEventListener('submit', (e) => {
        e.preventDefault();

        const data = {
            indexNumber: indexInput.value.trim(),
            fullName: nameInput.value.trim(),
            program: programInput.value.trim(),
            level: levelInput.value,
            email: emailInput.value.trim(),
            phone: phoneInput.value.trim(),
            status: statusInput.value
        };

        if (!data.indexNumber || !data.fullName || !data.program || !data.level || !data.email) {
            return;
        }

        if (recordIdInput.value) {
            // Update existing student
            const existing = students.find((s) => s.id === recordIdInput.value);
            if (existing) {
                Object.assign(existing, data);
            }
        } else {
            // Add new student
            students.push({
                id: String(Date.now()),
                ...data,
                created: new Date().toISOString().slice(0, 10)
            });
        }

        showStudents();
        formModal.close();
    });

    // Table row buttons (View, Edit, Delete)
    tbody?.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-action]');
        if (!btn) return;

        const student = students.find((s) => s.id === btn.dataset.studentId);
        if (!student) return;

        if (btn.dataset.action === 'view') openDrawer(student);
        if (btn.dataset.action === 'edit') openEditModal(student);
        if (btn.dataset.action === 'delete') openConfirmDelete(student);
    });

    // Drawer buttons
    document.getElementById('close-profile-drawer-btn')?.addEventListener('click', closeDrawer);
    document.getElementById('profile-drawer-backdrop')?.addEventListener('click', closeDrawer);

    document.getElementById('drawer-edit-btn')?.addEventListener('click', (e) => {
        const student = students.find((s) => s.id === e.currentTarget.dataset.studentId);
        closeDrawer();
        if (student) openEditModal(student);
    });

    document.getElementById('drawer-delete-btn')?.addEventListener('click', (e) => {
        const student = students.find((s) => s.id === e.currentTarget.dataset.studentId);
        closeDrawer();
        if (student) openConfirmDelete(student);
    });

    // Confirm delete button
    document.getElementById('confirm-action-btn')?.addEventListener('click', (e) => {
        const idToDelete = e.currentTarget.dataset.targetId;
        const index = students.findIndex((s) => s.id === idToDelete);
        if (index !== -1) {
            students.splice(index, 1);
            showStudents();
        }
        confirmDialog.close();
    });

    // Close buttons for modal and confirmation dialog
    document.getElementById('close-student-modal-btn')?.addEventListener('click', () => formModal.close());
    document.getElementById('cancel-student-modal-btn')?.addEventListener('click', () => formModal.close());
    document.getElementById('close-confirm-dialog-btn')?.addEventListener('click', () => confirmDialog.close());
    document.getElementById('cancel-confirm-btn')?.addEventListener('click', () => confirmDialog.close());

    // Render initial students
    showStudents();
}) ();