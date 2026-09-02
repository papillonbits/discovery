/* eslint-disable import/no-dynamic-require, global-require */
const mockRequireDashboardPage = () => {
  jest.mock('../../pattern/page/DashboardPage', () => 'DashboardPage')
  return require('../../pattern/page/DashboardPage')
}

const mockRequireInstancesPage = () => {
  jest.mock('../../pattern/page/InstancesPage', () => 'InstancesPage')
  return require('../../pattern/page/InstancesPage')
}

const mockRequireFilesPage = () => {
  jest.mock('../../pattern/page/FilesPage', () => 'FilesPage')
  return require('../../pattern/page/FilesPage')
}

const mockRequireCredentialsPage = () => {
  jest.mock('../../pattern/page/CredentialsPage', () => 'CredentialsPage')
  return require('../../pattern/page/CredentialsPage')
}

const mockRequirePipelinesPage = () => {
  jest.mock('../../pattern/page/PipelinesPage', () => 'PipelinesPage')
  return require('../../pattern/page/PipelinesPage')
}

const mockRequireMonitorsPage = () => {
  jest.mock('../../pattern/page/MonitorsPage', () => 'MonitorsPage')
  return require('../../pattern/page/MonitorsPage')
}

const mockRequireNotFoundPage = () => {
  jest.mock('../../pattern/page/NotFoundPage', () => 'NotFoundPage')
  return require('../../pattern/page/NotFoundPage')
}

const mockRequirePath = () => {
  jest.mock('../path', () => ({
    appRootPath: 'fantastic-app-root-path',
    dashboardPagePath: 'fantastic-dashboard-page-path',
    instancesPagePath: 'fantastic-instances-page-path',
    filesPagePath: 'fantastic-files-page-path',
    credentialsPagePath: 'fantastic-credentials-page-path',
    pipelinesPagePath: 'fantastic-pipelines-page-path',
    monitorsPagePath: 'fantastic-monitors-page-path',
    notFoundPagePath: 'fantastic-not-found-page-path',
  }))
  return require('../path')
}

describe('index', () => {
  const path = mockRequirePath()

  const requireIndex = () => require('../index')

  describe('appRootRoute', () => {
    const expectedAppRootRoute = {
      path: path.appRootPath,
    }

    test('must return app root route object', () => {
      const { appRootRoute } = requireIndex()
      expect(appRootRoute).toEqual(expectedAppRootRoute)
    })
  })

  describe('dashboardPageRoute', () => {
    const dashboardPage = mockRequireDashboardPage()

    const expectedDashboardPageRoute = {
      path: path.dashboardPagePath,
      clientComponent: dashboardPage.AsyncDashboardPage,
      serverComponent: dashboardPage.DashboardPage,
    }

    test('must return dashboard page route object', () => {
      const { dashboardPageRoute } = requireIndex()
      expect(dashboardPageRoute).toEqual(expectedDashboardPageRoute)
    })
  })

  describe('instancesPageRoute', () => {
    const instancesPage = mockRequireInstancesPage()

    const expectedInstancesPageRoute = {
      path: path.instancesPagePath,
      clientComponent: instancesPage.AsyncInstancesPage,
      serverComponent: instancesPage.InstancesPage,
    }

    test('must return instances page route object', () => {
      const { instancesPageRoute } = requireIndex()
      expect(instancesPageRoute).toEqual(expectedInstancesPageRoute)
    })
  })

  describe('filesPageRoute', () => {
    const filesPage = mockRequireFilesPage()

    const expectedFilesPageRoute = {
      path: path.filesPagePath,
      clientComponent: filesPage.AsyncFilesPage,
      serverComponent: filesPage.FilesPage,
    }

    test('must return files page route object', () => {
      const { filesPageRoute } = requireIndex()
      expect(filesPageRoute).toEqual(expectedFilesPageRoute)
    })
  })

  describe('credentialsPageRoute', () => {
    const credentialsPage = mockRequireCredentialsPage()

    const expectedCredentialsPageRoute = {
      path: path.credentialsPagePath,
      clientComponent: credentialsPage.AsyncCredentialsPage,
      serverComponent: credentialsPage.CredentialsPage,
    }

    test('must return credentials page route object', () => {
      const { credentialsPageRoute } = requireIndex()
      expect(credentialsPageRoute).toEqual(expectedCredentialsPageRoute)
    })
  })

  describe('pipelinesPageRoute', () => {
    const pipelinesPage = mockRequirePipelinesPage()

    const expectedPipelinesPageRoute = {
      path: path.pipelinesPagePath,
      clientComponent: pipelinesPage.AsyncPipelinesPage,
      serverComponent: pipelinesPage.PipelinesPage,
    }

    test('must return pipelines page route object', () => {
      const { pipelinesPageRoute } = requireIndex()
      expect(pipelinesPageRoute).toEqual(expectedPipelinesPageRoute)
    })
  })

  describe('monitorsPageRoute', () => {
    const monitorsPage = mockRequireMonitorsPage()

    const expectedMonitorsPageRoute = {
      path: path.monitorsPagePath,
      clientComponent: monitorsPage.AsyncMonitorsPage,
      serverComponent: monitorsPage.MonitorsPage,
    }

    test('must return monitors page route object', () => {
      const { monitorsPageRoute } = requireIndex()
      expect(monitorsPageRoute).toEqual(expectedMonitorsPageRoute)
    })
  })

  describe('notFoundPageRoute', () => {
    const notFoundPage = mockRequireNotFoundPage()

    const expectedNotFoundPageRoute = {
      clientComponent: notFoundPage.AsyncNotFoundPage,
      serverComponent: notFoundPage.NotFoundPage,
    }

    test('must return not found page route object', () => {
      const { notFoundPageRoute } = requireIndex()
      expect(notFoundPageRoute).toEqual(expectedNotFoundPageRoute)
    })
  })
})
/* eslint-enable import/no-dynamic-require, global-require */
